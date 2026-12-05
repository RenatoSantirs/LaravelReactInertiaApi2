<div align="center">

# 🛒 Laravel + React + Inertia: Tienda con API REST

Aplicación **Fullstack** con control de acceso por roles, API REST y pagos con **Mercado Pago**.

[![Demo en vivo](https://img.shields.io/badge/🔗_Demo_en_vivo-Render-46E3B7?style=for-the-badge)](https://laravelreactinertiaapi2.onrender.com/)

![Laravel](https://img.shields.io/badge/Laravel-12-FF2D20?logo=laravel&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-06B6D4?logo=tailwindcss&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)
![Pest](https://img.shields.io/badge/Tests-Pest-F28D1A)

</div>

---

## 🚀 Demo en vivo

**👉 https://laravelreactinertiaapi2.onrender.com/**

> ⏳ La primera carga puede tardar ~50 segundos: el plan gratuito de Render "duerme" el servicio por inactividad. Después funciona con normalidad.

### 🔑 Credenciales de prueba

| Rol | Correo | Contraseña |
|-----|--------|------------|
| Admin | `admin1@admin.com` | `123456789` |
| Gerente | `gerente@gmail.com` | `123456789` |
| Usuario | `user@gmail.com` | `123456789` |

### 💳 Pagos (Mercado Pago, modo sandbox)

Los pagos son de prueba y **no se cobra dinero real**. En el checkout aparecen dos usuarios de test de Mercado Pago que puedes copiar para completar la compra.

---

## ✨ Lo más destacado

- 🔐 **Autenticación** con Laravel Sanctum y **roles/permisos** con Spatie Permission
- 🛡️ **Policies** para autorización a nivel de modelo
- 🔌 **API REST** con 20 endpoints (`apiResource`, respuestas JSON, validación de requests)
- 💰 **Tienda con carrito y checkout** integrado con Mercado Pago
- ⚡ **SPA sin recargas** con React 19 + Inertia.js + TypeScript
- 🧪 **19 tests con Pest** y CI con **GitHub Actions**
- 🐳 **Docker** y despliegue en Render + Neon

---

## 🧰 Stack tecnológico

| Capa | Tecnologías |
|------|-------------|
| **Backend** | Laravel 12, Eloquent ORM, Sanctum, Spatie Permission, Policies, Middlewares |
| **Frontend** | React 19, Inertia.js, TypeScript, Tailwind CSS, Vite |
| **Base de datos** | MySQL / SQLite (local), PostgreSQL en Neon (producción) |
| **Pagos** | Mercado Pago (Wallet / Checkout Pro) |
| **Calidad** | Pest, ESLint, GitHub Actions |
| **DevOps** | Docker, Git / GitHub, Render |

---

## 📦 Módulos

CRUD completo para **Contactos, Alimentos, Streams y Usuarios**, con vistas Inertia y endpoints API para consumo externo, además de **carrito, checkout y órdenes**.

### Interfaz
- Diseño responsive con Tailwind CSS
- Tablas con estilos, estados hover e indicadores visuales (✅ ❌, Online / Offline)
- Confirmaciones de acciones destructivas (delete)
- Formularios con validaciones

---

## 🧠 Buenas prácticas aplicadas

- Separación de responsabilidades y controladores limpios
- Controladores Web separados de los de API
- Policies en lugar de lógica de autorización dentro del controlador
- Uso de `$fillable` en los modelos
- Uso correcto de los verbos HTTP
- Tipado con TypeScript

---

## ⚙️ Instalación local

**Requisitos:** PHP >= 8.2, Composer, Node.js >= 18, npm, MySQL o SQLite.

```bash
git clone https://github.com/RenatoSantirs/LaravelReactInertiaApi2.git
cd LaravelReactInertiaApi2

composer install
npm install

cp .env.example .env
php artisan key:generate

php artisan migrate --seed
npm run dev
php artisan serve
```

### Variables de entorno de Mercado Pago

```env
MERCADOPAGO_ACCESS_TOKEN=tu_access_token_de_prueba
MERCADOPAGO_PUBLIC_KEY=tu_public_key_de_prueba
```

### Tests

```bash
php artisan test
```

---

## 🎯 Objetivo del proyecto

Proyecto desarrollado como práctica profesional para consolidar:

- Desarrollo Fullstack y arquitectura MVC
- Integración Laravel + React
- Creación y consumo de APIs
- Seguridad y control de accesos
- Flujo de trabajo con Git

Orientado a demostrar habilidades de nivel **Junior Fullstack** en entornos reales.

---

## 👨‍💻 Autor

**Renato Jesus Santiago Sedano**, Junior Backend Developer (Laravel · PHP · React)

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?logo=linkedin&logoColor=white)](https://www.linkedin.com/in/renato-santiago-sedano)
[![Gmail](https://img.shields.io/badge/Gmail-D14836?logo=gmail&logoColor=white)](mailto:renatojesussantiago98@gmail.com)
[![GitHub](https://img.shields.io/badge/GitHub-181717?logo=github&logoColor=white)](https://github.com/RenatoSantirs)

## 📬 Contratación

¿Buscas un desarrollador junior Laravel + React? Escríbeme a **renatojesussantiago98@gmail.com**.
