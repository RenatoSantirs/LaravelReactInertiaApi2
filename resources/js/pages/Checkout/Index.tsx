import AppLayout from '@/layouts/app-layout';
import { initMercadoPago, Wallet } from '@mercadopago/sdk-react';
import { useEffect, useState } from 'react';

interface CheckoutProps {
  preferenceId?: string | null;
  mpPublicKey?: string | null;
}

const TEST_USERS = [
  {
    id: 'user-1',
    label: 'Test Usuario 1',
    username: 'TESTUSER537903011836884882',
    password: 'vLgwWlPKbv',
  },
  {
    id: 'user-2',
    label: 'Test Usuario 2',
    username: 'TESTUSER3919930354186456503',
    password: 'gD8VS5v22G',
  },
];

export default function Checkout({ preferenceId, mpPublicKey }: CheckoutProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [mpReady, setMpReady] = useState(false);
  const [walletReady, setWalletReady] = useState(false);

  useEffect(() => {
    if (mpPublicKey) {
      initMercadoPago(mpPublicKey, { locale: 'es-PE' });
      setMpReady(true);
    }
  }, [mpPublicKey]);

  const handleCopy = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    }
  };

  return (
    <AppLayout>
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
            Checkout
          </h1>
          <p className="mt-1 text-sm text-neutral-500 dark:text-neutral-400">
            Completa tu pago con Mercado Pago o usa una cuenta de prueba para testear el flujo.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
              <div className="mb-4 flex items-center justify-between border-b border-neutral-200 pb-4 dark:border-neutral-800">
                <div>
                  <h2 className="text-base font-semibold text-neutral-900 dark:text-white">
                    Pasarela de pago
                  </h2>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    Pago protegido con Mercado Pago
                  </p>
                </div>
                <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                  Seguro
                </span>
              </div>

              {preferenceId && mpReady ? (
                <div className="rounded-xl border border-neutral-200/80 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-950/60">
                  {!walletReady && (
                    <div className="mb-3 flex items-center justify-center gap-2 text-sm text-neutral-500 dark:text-neutral-400">
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-neutral-400 border-t-transparent" />
                      Cargando método de pago, espere por favor...
                    </div>
                  )}
                  <Wallet
                    initialization={{ preferenceId }}
                    onReady={() => setWalletReady(true)}
                  />
                </div>
              ) : !preferenceId ? (
                <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-700 dark:text-amber-300">
                  No se recibió un <code className="font-mono">preferenceId</code> válido desde el controlador.
                </div>
              ) : !mpPublicKey ? (
                <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-700 dark:text-amber-300">
                  No se recibió la Public Key de Mercado Pago desde el controlador.
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2 rounded-xl border border-neutral-200/80 p-4 text-sm text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-neutral-400 border-t-transparent" />
                  Preparando el pago, espere por favor...
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-sky-500/30 bg-sky-500/5 p-6 shadow-sm dark:bg-sky-500/10">
              <div className="mb-3 flex items-center justify-between">
                <span className="rounded-md bg-sky-500/15 px-2.5 py-1 text-xs font-semibold text-sky-700 dark:text-sky-300">
                  Entorno de pruebas
                </span>
              </div>

              <h2 className="text-base font-semibold text-neutral-900 dark:text-white">
                Usuarios para probar la pasarela
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                Para probar esta pasarela de pago puedes usar este usuario o el segundo usuario de prueba:
              </p>

              <div className="mt-4 space-y-4">
                {TEST_USERS.map((user) => (
                  <div
                    key={user.id}
                    className="rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900"
                  >
                    <p className="mb-3 text-sm font-semibold text-neutral-900 dark:text-white">
                      {user.label}
                    </p>

                    <div className="space-y-2.5 text-xs">
                      <div className="flex items-center justify-between gap-2 rounded-lg bg-neutral-100 px-3 py-2 dark:bg-neutral-800">
                        <div className="min-w-0">
                          <span className="block text-[10px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                            Usuario
                          </span>
                          <span className="block truncate font-mono text-neutral-900 dark:text-neutral-100">
                            {user.username}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy(user.username, `${user.id}-user`)}
                          className="shrink-0 rounded-md border border-neutral-300 bg-white px-2.5 py-1 text-[11px] font-medium text-neutral-700 transition hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-700"
                        >
                          {copiedId === `${user.id}-user` ? 'Copiado' : 'Copiar'}
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-2 rounded-lg bg-neutral-100 px-3 py-2 dark:bg-neutral-800">
                        <div className="min-w-0">
                          <span className="block text-[10px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                            Contraseña
                          </span>
                          <span className="block font-mono text-neutral-900 dark:text-neutral-100">
                            {user.password}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy(user.password, `${user.id}-pass`)}
                          className="shrink-0 rounded-md border border-neutral-300 bg-white px-2.5 py-1 text-[11px] font-medium text-neutral-700 transition hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-700"
                        >
                          {copiedId === `${user.id}-pass` ? 'Copiado' : 'Copiar'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}