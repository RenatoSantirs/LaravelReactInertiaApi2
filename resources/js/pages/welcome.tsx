import { Head, Link } from '@inertiajs/react';

const NOMBRE_NEGOCIO = 'Aurea Cosmiatría. Todos los derechos reservados.';
const BOOKING_URL = '/citas/crear';
const DIRECCION = 'Av. Real 123, Huancayo';
const EMAIL = 'hola@aureacosmiatria.pe';
const TELEFONO = '+51 999 999 999';
const PORCENTAJE_RESERVA = 30;

const SERVICIOS_FALLBACK = [
    {
        id: 1,
        nombre: 'Limpieza facial profunda',
        descripcion: 'Limpieza, exfoliación suave y mascarilla para una piel fresca y luminosa.',
        precio_normal: '125.00',
        precio_oferta: '100.00',
        duracion_minutos: 60,
        imagen: 'https://placehold.co/800x600/f7e8e3/8a6d4f?text=Limpieza+Facial',
        activo: true,
    },
    {
        id: 2,
        nombre: 'Hidratación facial',
        descripcion: 'Sérum y mascarilla hidratante para devolver la suavidad y el brillo.',
        precio_normal: '110.00',
        precio_oferta: '85.00',
        duracion_minutos: 45,
        imagen: 'https://placehold.co/800x600/e8eee6/6f7f62?text=Hidratacion',
        activo: true,
    },
    {
        id: 3,
        nombre: 'Peeling suave',
        descripcion: 'Renueva la piel con un peeling delicado ideal para rostro sensible.',
        precio_normal: '150.00',
        precio_oferta: '120.00',
        duracion_minutos: 45,
        imagen: 'https://placehold.co/800x600/f3e4e9/8a6d4f?text=Peeling',
        activo: true,
    },
    {
        id: 4,
        nombre: 'Masaje facial relax',
        descripcion: 'Masaje facial y de cuello que alivia la tensión y mejora la circulación.',
        precio_normal: '140.00',
        precio_oferta: '110.00',
        duracion_minutos: 50,
        imagen: 'https://placehold.co/800x600/f7e8e3/8a6d4f?text=Masaje+Facial',
        activo: true,
    },
];

const pasos = (porcentajeReserva: number) => [
    {
        numero: '1',
        titulo: 'Elige tu tratamiento',
        texto: 'Explora nuestros servicios y selecciona el que mejor va contigo.',
    },
    {
        numero: '2',
        titulo: `Reserva con el ${porcentajeReserva}%`,
        texto: 'Paga con Mercado Pago y asegura tu fecha y hora favorita.',
    },
    {
        numero: '3',
        titulo: 'Paga el resto después',
        texto: 'Completa el pago al finalizar tu tratamiento, sin sorpresas.',
    },
];

export default function Welcome() {
    const isAuthenticated = false;
    const destacados = SERVICIOS_FALLBACK;
    const pasosActuales = pasos(PORCENTAJE_RESERVA);

    const calcularMontoReserva = (precioOferta: string, porcentaje: number) => {
        const monto = (parseFloat(precioOferta) * porcentaje) / 100;
        return `S/ ${monto.toFixed(2)}`;
    };

    return (
        <>
            <Head title={`${NOMBRE_NEGOCIO} | Cosmiatría y estética`}>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link
                    href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Inter:wght@400;500;600&display=swap"
                    rel="stylesheet"
                />
            </Head>

            <style dangerouslySetInnerHTML={{ __html: `.fuente-titulo { font-family: 'Fraunces', Georgia, serif; }` }} />

            <div
                className="min-h-screen bg-[#fcf8f3] text-[#4d3b38]"
                style={{ fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif' }}
            >
                <div className="border-b border-[#e2d3ce] bg-[#f7e8e3] px-4 py-2.5 text-center text-xs font-medium text-[#7b4f47]">
                    Entorno de demostración (Sandbox): Los pagos se procesan en modo prueba de Mercado Pago. No uses tarjetas reales.
                </div>
                <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-6">
                    <Link href="/" className="fuente-titulo text-2xl font-semibold tracking-tight">
                        Aurea <span className="text-[#a1695f]">Cosmiatría</span>
                    </Link>

                    <nav className="flex items-center gap-2 sm:gap-5">
                        <a href="#servicios" className="hidden text-sm text-[#7b6a65] hover:text-[#a1695f] sm:block">
                            Servicios
                        </a>
                        <a href="#como-funciona" className="hidden text-sm text-[#7b6a65] hover:text-[#a1695f] sm:block">
                            Cómo funciona
                        </a>

                        {isAuthenticated ? (
                            <Link
                                href="/dashboard"
                                className="rounded-full border border-[#e2d3ce] bg-white px-4 py-2 text-sm font-medium transition hover:border-[#a1695f] sm:px-5"
                            >
                                Mi cuenta
                            </Link>
                        ) : (
                            <>
                                <Link href="/login" className="px-2 text-sm text-[#7b6a65] hover:text-[#a1695f]">
                                    Ingresar
                                </Link>
                                <Link
                                    href="/register"
                                    className="rounded-full bg-[#a1695f] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#8d574e] sm:px-5"
                                >
                                    Registrarme
                                </Link>
                            </>
                        )}
                    </nav>
                </header>

                <main>
                    <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-12 sm:py-20 lg:grid-cols-2 lg:gap-16">
                        <div>
                            <span className="inline-block rounded-full bg-[#f7e8e3] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#a1695f]">
                                Cuidado facial con cita previa
                            </span>
                            <h1 className="fuente-titulo mt-6 text-4xl leading-[1.1] font-medium sm:text-5xl lg:text-6xl">
                                Tu piel, merece un momento <span className="text-[#a1695f]">solo para ti</span>
                            </h1>
                            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#7b6a65] sm:text-lg">
                                Tratamientos de cosmiatría y estética en un espacio tranquilo, elegante y pensado para
                                ti. Elige tu hora y paga solo el {PORCENTAJE_RESERVA}% ahora.
                            </p>

                            <div className="mt-8 flex flex-wrap gap-3">
                                <Link
                                    href={BOOKING_URL}
                                    className="rounded-full bg-[#a1695f] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-[#a1695f]/20 transition hover:bg-[#8d574e]"
                                >
                                    Reserva tu cita
                                </Link>
                                <a
                                    href="#servicios"
                                    className="rounded-full border border-[#e2d3ce] bg-white px-7 py-3 text-sm font-semibold text-[#6f5b56] transition hover:border-[#a1695f]"
                                >
                                    Ver tratamientos
                                </a>
                            </div>

                            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-[#8a7560]">
                                <span>✨ Atención personalizada</span>
                                <span>🌿 Productos suaves</span>
                                <span>💳 Paga el resto después</span>
                            </div>
                        </div>

                        <div className="relative">
                            <div className="absolute -inset-4 rounded-[3rem] bg-[#f3e4e9] blur-2xl" aria-hidden />
                            <img
                                src="https://placehold.co/900x1000/f7e8e3/8a6d4f?text=Aurea+Cosmiatria"
                                alt="Espacio de cosmiatría y cuidado facial"
                                className="relative aspect-[4/5] w-full rounded-[2.5rem] object-cover shadow-2xl shadow-[#7b655f]/20"
                            />
                            <div className="absolute -bottom-6 left-6 rounded-2xl bg-white/95 px-5 py-4 shadow-xl backdrop-blur">
                                <p className="fuente-titulo text-2xl text-[#a1695f]">{PORCENTAJE_RESERVA}%</p>
                                <p className="text-xs text-[#7b6a65]">de adelanto para reservar</p>
                            </div>
                        </div>
                    </section>

                    <section id="servicios" className="bg-white/70 py-16 sm:py-20">
                        <div className="mx-auto max-w-6xl px-6">
                            <div className="max-w-2xl">
                                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a1695f]">
                                    Tratamientos destacados
                                </p>
                                <h2 className="fuente-titulo mt-3 text-3xl font-medium sm:text-4xl">
                                    Pequeños rituales, grandes resultados
                                </h2>
                                <p className="mt-4 text-sm leading-relaxed text-[#7b6a65] sm:text-base">
                                    Precios de oferta por tiempo limitado. Reserva con el {PORCENTAJE_RESERVA}% y
                                    disfruta el resto al finalizar tu sesión.
                                </p>
                            </div>

                            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                                {destacados.map((servicio) => (
                                    <div
                                        key={servicio.id}
                                        className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#e9dcd7] bg-white shadow-sm transition hover:shadow-md"
                                    >
                                        <div>
                                            <img
                                                src={servicio.imagen}
                                                alt={servicio.nombre}
                                                className="aspect-[4/3] w-full object-cover"
                                            />
                                            <div className="p-5">
                                                <div className="flex items-center justify-between text-xs text-[#8a7560]">
                                                    <span>⏱️ {servicio.duracion_minutos} min</span>
                                                    <div className="flex items-center gap-1.5">
                                                        <span className="line-through opacity-60">
                                                            S/ {servicio.precio_normal}
                                                        </span>
                                                        <span className="font-semibold text-[#a1695f]">
                                                            S/ {servicio.precio_oferta}
                                                        </span>
                                                    </div>
                                                </div>
                                                <h3 className="fuente-titulo mt-2 text-lg font-medium text-[#4d3b38]">
                                                    {servicio.nombre}
                                                </h3>
                                                <p className="mt-2 text-xs leading-relaxed text-[#7b6a65]">
                                                    {servicio.descripcion}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="px-5 pb-5">
                                            <p className="text-xs text-[#8a7560]">
                                                Reserva con{' '}
                                                <strong>
                                                    {calcularMontoReserva(servicio.precio_oferta, PORCENTAJE_RESERVA)}
                                                </strong>
                                            </p>
                                            <Link
                                                href="/login"
                                                className="mt-4 block rounded-full border border-[#a1695f] px-4 py-2 text-center text-xs font-semibold text-[#a1695f] transition hover:bg-[#a1695f] hover:text-white"
                                            >
                                                Reservar
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    <section id="como-funciona" className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
                        <div className="text-center">
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a1695f]">
                                Cómo funciona
                            </p>
                            <h2 className="fuente-titulo mt-3 text-3xl font-medium sm:text-4xl">Así de sencillo</h2>
                        </div>

                        <div className="mt-12 grid gap-6 md:grid-cols-3">
                            {pasosActuales.map((paso) => (
                                <div
                                    key={paso.numero}
                                    className="rounded-3xl border border-[#e9dcd7] bg-white p-7 text-center shadow-[0_18px_45px_-30px_rgba(93,61,54,0.5)]"
                                >
                                    <span className="fuente-titulo mx-auto flex size-12 items-center justify-center rounded-full bg-[#f7e8e3] text-xl text-[#a1695f]">
                                        {paso.numero}
                                    </span>
                                    <h3 className="fuente-titulo mt-5 text-xl text-[#4d3b38]">{paso.titulo}</h3>
                                    <p className="mt-3 text-sm leading-relaxed text-[#7b6a65]">{paso.texto}</p>
                                </div>
                            ))}
                        </div>

                        <div className="mt-12 text-center">
                            <Link
                                href={BOOKING_URL}
                                className="rounded-full bg-[#4d3b38] px-8 py-3 text-sm font-semibold text-white transition hover:bg-[#382b29]"
                            >
                                Reserva tu cita
                            </Link>
                        </div>
                    </section>
                </main>

                <footer className="border-t border-[#e9dcd7] bg-white/60">
                    <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 sm:grid-cols-3">
                        <div>
                            <p className="fuente-titulo text-xl font-semibold">
                                Aurea <span className="text-[#a1695f]">Cosmiatría</span>
                            </p>
                            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#7b6a65]">
                                Un espacio para cuidar tu piel y tu bienestar, con citas programadas y atención
                                personalizada.
                            </p>
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold text-[#4d3b38]">Contacto</h3>
                            <p className="mt-3 text-sm text-[#7b6a65]">{DIRECCION}</p>
                            <a href={`mailto:${EMAIL}`} className="mt-2 block text-sm text-[#7b6a65] hover:text-[#a1695f]">
                                {EMAIL}
                            </a>
                            <a
                                href={`tel:${TELEFONO.replace(/\s/g, '')}`}
                                className="mt-2 block text-sm text-[#7b6a65] hover:text-[#a1695f]"
                            >
                                {TELEFONO}
                            </a>
                        </div>
                        <div>
                            <h3 className="text-sm font-semibold text-[#4d3b38]">Horario</h3>
                            <p className="mt-3 text-sm text-[#7b6a65]">Lunes a viernes: 9:00 a 18:00</p>
                            <p className="mt-1 text-sm text-[#7b6a65]">Sábados: 9:00 a 14:00</p>
                            <p className="mt-4 text-xs text-[#8a7560]">
                                © {new Date().getFullYear()} {NOMBRE_NEGOCIO}. Todos los derechos reservados.
                            </p>
                        </div>
                    </div>

                    <div className="border-t border-[#e9dcd7] py-5 text-center text-xs text-[#8a7560]">
                        Proyecto desarrollado por Renato Santiago ·{' '}
                        <a
                            href="https://github.com/RenatoSantirs/RenatoSantirs"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline hover:text-[#a1695f]"
                        >
                            Ver portafolio
                        </a>
                    </div>
                </footer>
            </div>
        </>
    );
}