import AppLayout from '@/layouts/app-layout';
import { Head, Link, usePage } from '@inertiajs/react';
import { iniciarTutorialManual } from '@/components/GuidedTour';

interface StoreProduct {
  id: number;
  nombre: string;
  descripcion: string | null;
  precio: number | string;
  stock: number;
}

interface StoreIndexProps {
  products?: {
    data?: StoreProduct[];
  };
}

const breadcrumbs = [
  {
    title: 'Tienda',
    href: '/dashboard',
  },
];

export default function Dashboard({ products }: StoreIndexProps) {
  const { auth } = usePage<{ auth?: { user?: { roles?: string[] } } }>().props;
  const roles = auth?.user?.roles || [];
  const isAdminOrGerente = roles.includes('admin') || roles.includes('gerente');

  const listaProductos = products?.data ?? [];

  const formatearSoles = (monto: number | string) => {
    const numero = Number(monto);
    return isNaN(numero) ? `S/ ${monto}` : `S/ ${numero.toFixed(2)}`;
  };
  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Tienda" />
      {isAdminOrGerente && (
        <button
          type="button"
          onClick={iniciarTutorialManual}
          className="rounded-full border border-[#e2d3ce] bg-white px-5 py-2 text-sm font-medium text-[#6f5b56] transition hover:border-[#a1695f]"
        >
          ❓ Ver guía
        </button>
      )}
      <div className="min-h-screen bg-[#fcf8f3] p-4 sm:p-8">
        <div className="mx-auto max-w-6xl">
          <header className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a1695f]">
                Catálogo de productos
              </p>
              <h1 className="mt-2 font-serif text-3xl text-[#4d3b38] sm:text-4xl">
                Nuestra Tienda 🛒
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#7b6a65]">
                Explora nuestros productos disponibles, revisa el stock y selecciona el que deseas comprar.
              </p>
            </div>
          </header>

          {listaProductos.length === 0 ? (
            <div className="rounded-3xl border border-[#e9dcd7] bg-white p-12 text-center text-[#7b6a65]">
              No hay productos disponibles en este momento.
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {listaProductos.map((p: any) => (
                <Link
                  key={p.id}
                  href={`/store/products/${p.id}`}
                  className="cuadrado-producto-tienda flex flex-col justify-between rounded-3xl border border-[#e9dcd7] bg-white p-6 shadow-sm transition hover:border-[#a1695f] hover:shadow-md"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="font-serif text-xl text-[#4d3b38]">{p.nombre}</h2>
                      <span
                        className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${p.stock > 0
                          ? 'bg-[#f7e8e3] text-[#a1695f]'
                          : 'bg-gray-100 text-gray-500'
                          }`}
                      >
                        {p.stock > 0 ? `Quedan: ${p.stock}` : 'Agotado'}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#7b6a65]">
                      {p.descripcion}
                    </p>
                  </div>

                  <div className="mt-6">
                    <p className="mb-4 text-lg font-bold text-[#4d3b38]">
                      {formatearSoles(p.precio)}
                    </p>
                    <span className="block rounded-full bg-[#a1695f] px-5 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-[#8d574e]">
                      {p.stock > 0 ? 'Comprar producto' : 'Ver detalle'}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}