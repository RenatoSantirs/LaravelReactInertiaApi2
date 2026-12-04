import { useEffect, useSyncExternalStore } from 'react';
import { driver } from 'driver.js';
import 'driver.js/dist/driver.css';
import { router, usePage } from '@inertiajs/react';

const ACTIVE = 'cosmetic_tour_active';
const STEP = 'cosmetic_tour_step';

// ---- pequeño store para que el sidebar se entere del cambio ----
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const subscribe = (l: () => void) => {
    listeners.add(l);
    return () => listeners.delete(l);
};

export function useTourActivo() {
    return useSyncExternalStore(
        subscribe,
        () => localStorage.getItem(ACTIVE) === 'true',
        () => false, // SSR
    );
}

export function iniciarTutorialManual() {
    localStorage.removeItem(STEP);
    localStorage.setItem(ACTIVE, 'true');
    emit();
    router.visit('/dashboard');
}

const terminar = () => {
    localStorage.removeItem(STEP);
    localStorage.removeItem(ACTIVE);
    emit();
    // si lo cerró estando en el dashboard (que ya se oculta), lo devolvemos al inicio
    if (window.location.pathname === '/dashboard') router.visit('/inicio');
};

type Paso = {
    el: HTMLElement;
    titulo: string;
    texto: string;
    lado: 'top' | 'bottom' | 'left' | 'right';
    boton: string;
    bloquear?: boolean;
    siguiente: () => void;
    alClick?: () => void;
};

function mostrar(p: Paso) {
    let cerrado = false;

    const d = driver({
        showProgress: false,
        showButtons: ['next', 'close'],
        nextBtnText: p.boton,
        doneBtnText: p.boton,
        onDestroyed: () => {
            if (!cerrado) terminar();
        },
        steps: [
            {
                element: p.el,
                disableActiveInteraction: p.bloquear ?? false,
                popover: {
                    title: p.titulo,
                    description: p.texto,
                    side: p.lado,
                    align: 'center',
                    onNextClick: () => {
                        cerrado = true;
                        p.siguiente();
                        d.destroy();
                    },
                },
            },
        ],
    });

    const clickElemento = () => {
        cerrado = true;
        p.alClick?.();
    };
    if (p.alClick) p.el.addEventListener('click', clickElemento, { once: true });

    d.drive();

    return () => {
        cerrado = true;
        p.el.removeEventListener('click', clickElemento);
        d.destroy();
    };
}

export function useGuidedTour() {
    const { url } = usePage();

    useEffect(() => {
        if (localStorage.getItem(ACTIVE) !== 'true') return; // solo corre si se pulsó "Ver guía"

        const paso = localStorage.getItem(STEP); // null | 'tienda' | 'nuevo_producto'
        const ruta = url.split('?')[0];
        const limpiezas: Array<() => void> = [];
        let observer: MutationObserver | null = null;

        const irAProductos = () => {
            localStorage.setItem(STEP, 'nuevo_producto');
            router.visit('/products');
        };

        const pasoSidebar = () => {
            const menu =
                document.getElementById('menu-productos') ??
                document.querySelector<HTMLElement>('a[href="/products"]');

            if (!menu) {
                irAProductos();
                return;
            }
            limpiezas.push(
                mostrar({
                    el: menu,
                    titulo: '3. Crear y administrar productos',
                    texto: 'Entra a "Productos" para crear productos nuevos.',
                    lado: 'right',
                    boton: 'Ir a Productos →',
                    siguiente: irAProductos,
                    alClick: () => localStorage.setItem(STEP, 'nuevo_producto'),
                }),
            );
        };

        const intentar = (): boolean => {
            if (ruta === '/dashboard' && !paso) {
                const el = document.getElementById('dashboard-contenido');
                if (!el) return false;
                limpiezas.push(
                    mostrar({
                        el,
                        titulo: '1. Así se vería tu catálogo',
                        texto: 'Puedes crear tus productos de esta manera como ejemplo.',
                        lado: 'over',
                        boton: 'Siguiente →',
                        bloquear: true,
                        siguiente: () => {
                            localStorage.setItem(STEP, 'tienda');
                            router.visit('/inicio');
                        },
                    }),
                );
                return true;
            }

            if (ruta === '/inicio' && paso === 'tienda') {
                const el = document.querySelector<HTMLElement>('.cuadrado-producto-tienda');
                if (!el) return false;
                limpiezas.push(
                    mostrar({
                        el,
                        titulo: '2. Explora tus productos',
                        texto: 'En este apartado se compraría sus productos, y para crear ponga siguiente',
                        lado: 'top',
                        boton: 'Siguiente →',
                        siguiente: () => {
                            const t = setTimeout(pasoSidebar, 200);
                            limpiezas.push(() => clearTimeout(t));
                        },
                    }),
                );
                return true;
            }

            if (ruta === '/products' && paso === 'nuevo_producto') {
                const el =
                    document.getElementById('btn-nuevo-producto') ??
                    document.querySelector<HTMLElement>('a[href="/products/create"]');
                if (!el) return false;
                limpiezas.push(
                    mostrar({
                        el,
                        titulo: '4. Crea un nuevo producto',
                        texto: 'Haz clic en "Nuevo" para registrar un producto.',
                        lado: 'left',
                        boton: '¡Listo!',
                        siguiente: terminar,
                        alClick: terminar,
                    }),
                );
                return true;
            }

            return false;
        };

        const timer = setTimeout(() => {
            if (!intentar()) {
                observer = new MutationObserver(() => {
                    if (intentar()) observer?.disconnect();
                });
                observer.observe(document.body, { childList: true, subtree: true });
            }
        }, 250);

        return () => {
            clearTimeout(timer);
            observer?.disconnect();
            limpiezas.forEach((f) => f());
        };
    }, [url]);
}