import AppLayout from '@/layouts/app-layout';
import { Head, Link } from '@inertiajs/react';

const breadcrumbs = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
];

const porcentajeReserva = 30;

const serviciosMock = [
    {
        id: 1,
        nombre: 'Limpieza Facial Profunda',
        descripcion: 'Tratamiento completo para remover impurezas, puntos negros e hidratar profundamente.',
        duracion_minutos: 60,
        precio_oferta: 120,
    },
    {
        id: 2,
        nombre: 'Masaje Relajante con Aromaterapia',
        descripcion: 'Sesión antiestrés de cuerpo completo utilizando aceites esenciales naturales.',
        duracion_minutos: 50,
        precio_oferta: 100,
    },
    {
        id: 3,
        nombre: 'Hidratación Capilar Profunda',
        descripcion: 'Revitaliza tu cabello dañado con un baño de cremas nutritivas y sellado.',
        duracion_minutos: 45,
        precio_oferta: 80,
    },
];

export default function Dashboard() {
    const esAdmin = true; // Cambia a false si deseas probar la vista sin privilegios de administrador

    const calcularMontoReserva = (precio: number, porcentaje: number) => {
        return (precio * porcentaje) / 100;
    };

    const formatearSoles = (monto: number) => {
        return `S/ ${monto.toFixed(2)}`;
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Reserva tu cita" />

            <div className="min-h-screen bg-[#fcf8f3] p-4 sm:p-8">
                <div className="mx-auto max-w-6xl">
                    <header className="mb-10 flex flex-wrap items-end justify-between gap-6">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a1695f]">
                                Catálogo de tratamientos
                            </p>
                            <h1 className="mt-2 font-serif text-3xl text-[#4d3b38] sm:text-4xl">
                                Hola, Bienvenida 🌸
                            </h1>
                            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#7b6a65]">
                                Elige tu tratamiento favorito y separa tu hora con solo el {porcentajeReserva}%. El resto
                                se paga después del tratamiento.
                            </p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            <Link
                                href="/inicio"
                                className="rounded-full border border-[#e2d3ce] bg-white px-5 py-2 text-sm font-medium text-[#6f5b56] transition hover:border-[#a1695f]"
                            >
                                Mis citas
                            </Link>
                            {esAdmin && (
                                <Link
                                    href="/inicio"
                                    className="rounded-full border border-[#e2d3ce] bg-white px-5 py-2 text-sm font-medium text-[#6f5b56] transition hover:border-[#a1695f]"
                                >
                                    Administrar citas
                                </Link>
                            )}
                        </div>
                    </header>

                    {serviciosMock.length === 0 ? (
                        <div className="rounded-3xl border border-[#e9dcd7] bg-white p-12 text-center text-[#7b6a65]">
                            Próximamente publicaremos nuestros tratamientos.
                        </div>
                    ) : (
                        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                            {serviciosMock.map((servicio, index) => (
                                <div
                                    key={servicio.id}
                                    className="flex flex-col justify-between rounded-3xl border border-[#e9dcd7] bg-white p-6 shadow-sm transition hover:shadow-md"
                                >
                                    <div>
                                        <h3 className="font-serif text-xl text-[#4d3b38]">{servicio.nombre}</h3>
                                        <p className="mt-2 text-sm leading-relaxed text-[#7b6a65]">
                                            {servicio.descripcion}
                                        </p>
                                        <div className="mt-4 flex items-center gap-2 text-xs font-medium text-[#a1695f]">
                                            <span>⏱️ {servicio.duracion_minutos} mins</span>
                                            <span>•</span>
                                            <span>Precio: {formatearSoles(servicio.precio_oferta)}</span>
                                        </div>
                                    </div>
                                    <div className="mt-6">
                                        <Link
                                            id={index === 0 ? 'btn-reservar-tratamiento' : undefined}
                                            href="/inicio"
                                            className="block rounded-full bg-[#a1695f] px-5 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-[#8d574e]"
                                        >
                                            Reserva con{' '}
                                            {formatearSoles(
                                                calcularMontoReserva(servicio.precio_oferta, porcentajeReserva),
                                            )}{' '}
                                            ({porcentajeReserva}%)
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}