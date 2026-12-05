FROM php:8.4-apache

# Dependencias del sistema y extensiones de PHP
RUN apt-get update && apt-get install -y --no-install-recommends \
        unzip git curl zip ca-certificates libzip-dev libicu-dev libpq-dev \
    && docker-php-ext-install pdo pdo_mysql pdo_pgsql intl zip \
    && rm -rf /var/lib/apt/lists/*

# Node.js 20
RUN curl -fsSL https://deb.nodesource.com/setup_20.x | bash - \
    && apt-get install -y --no-install-recommends nodejs \
    && rm -rf /var/lib/apt/lists/*

# Composer
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

# Habilita mod_rewrite (rutas de Laravel)
RUN a2enmod rewrite

WORKDIR /var/www/html

# 1) Dependencias primero para aprovechar la caché de Docker
COPY composer.json composer.lock ./
RUN composer install --no-dev --no-interaction --prefer-dist --no-scripts --no-autoloader

COPY package.json package-lock.json ./
RUN npm ci

# 2) Resto del proyecto
COPY . .

# Variable pública de Vite (se incrusta en el JS durante el build)
ARG VITE_MP_PUBLIC_KEY
ENV VITE_MP_PUBLIC_KEY=$VITE_MP_PUBLIC_KEY
RUN echo "VITE_MP_PUBLIC_KEY length: ${#VITE_MP_PUBLIC_KEY}"

# 3) Autoload, entorno temporal para Artisan y compilación de Vite
RUN rm -f bootstrap/cache/*.php \
    && composer dump-autoload --optimize \
    && cp .env.example .env \
    && php artisan key:generate --force \
    && SKIP_WAYFINDER=true npm run build \
    && rm -f .env bootstrap/cache/*.php

# Configuración de Apache
COPY ./docker/apache/000-default.conf /etc/apache2/sites-available/000-default.conf

# Permisos de escritura para Laravel
RUN mkdir -p /var/www/html/storage /var/www/html/bootstrap/cache \
    && chown -R www-data:www-data /var/www/html/storage /var/www/html/bootstrap/cache

COPY docker/entrypoint.sh /usr/local/bin/entrypoint.sh
RUN chmod +x /usr/local/bin/entrypoint.sh
CMD ["entrypoint.sh"]