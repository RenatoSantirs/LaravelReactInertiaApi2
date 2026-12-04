import { useEffect } from 'react';
import { driver } from 'driver.js';
import 'driver.js/dist/driver.css';
import { router } from '@inertiajs/react';

export function useGuidedTour() {
    useEffect(() => {
        // Si el usuario ya completó el tour, no hacemos nada
        if (localStorage.getItem('cosmetic_tour_done') === 'true') {
            return;
        }

        const pendingStep = localStorage.getItem('cosmetic_tour_step');
        const path = window.location.pathname;

        // Función para verificar y lanzar el tour cuando el elemento aparezca en el DOM
        const checkAndRunTour = () => {
            // PASO 1: En la página de Dashboard
            if (path.includes('dashboard') && !pendingStep) {
                const boton = document.querySelector('#btn-reservar-tratamiento');
                if (boton) {
                    const driverObj = driver({
                        showProgress: true,
                        animate: true,
                        nextBtnText: 'Siguiente →',
                        doneBtnText: 'Siguiente →',
                        steps: [
                            {
                                element: '#btn-reservar-tratamiento',
                                popover: {
                                    title: '1. Reserva tu tratamiento',
                                    description: 'Haz clic en "Reserva con S/ 36.00 (30%)" para separar tu cita.',
                                    side: 'bottom',
                                    align: 'start',
                                },
                            },
                        ],
                    });

                    // Si hacen clic en el botón de reserva, guardamos el siguiente paso
                    boton.addEventListener(
                        'click',
                        () => {
                            localStorage.setItem('cosmetic_tour_step', 'tienda');
                            driverObj.destroy();
                        },
                        { once: true }
                    );

                    driverObj.drive();
                    return true; // Encontrado y ejecutado
                }
            }

            // PASO 2: En la página de Inicio o Tienda
            if (pendingStep === 'tienda') {
                const tarjeta = document.querySelector('.cuadrado-producto-tienda');
                if (tarjeta) {
                    const driverTienda = driver({
                        showProgress: true,
                        animate: true,
                        doneBtnText: '¡Entendido!',
                        steps: [
                            {
                                element: '.cuadrado-producto-tienda',
                                popover: {
                                    title: '2. Agrega tus productos',
                                    description: 'Acá se pueden agregar los productos haciendo clic en cada recuadro.',
                                    side: 'top',
                                    align: 'center',
                                    // Guardamos y finalizamos el tour al hacer clic en "¡Entendido!"
                                    onPopoverRender: (popover, { config, state }) => {
                                        const doneButton = popover.footerButtons.querySelector('.driver-popover-next-btn');
                                        if (doneButton) {
                                            doneButton.addEventListener('click', () => {
                                                localStorage.removeItem('cosmetic_tour_step');
                                                localStorage.setItem('cosmetic_tour_done', 'true');
                                            }, { once: true });
                                        }
                                    }
                                },
                            },
                        ],
                    });

                    driverTienda.drive();
                    return true; // Encontrado y ejecutado
                }
            }
            return false;
        };

        // Intentamos ejecutarlo inmediatamente
        if (checkAndRunTour()) return;

        // Si el DOM aún se está cargando, usamos un observador para dispararlo en cuanto aparezca
        const observer = new MutationObserver(() => {
            if (checkAndRunTour()) {
                observer.disconnect();
            }
        });

        observer.observe(document.body, { childList: true, subtree: true });

        return () => observer.disconnect();
    }, []);
}