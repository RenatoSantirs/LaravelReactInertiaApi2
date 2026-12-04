import React from 'react';

export function AppLogoIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            {...props}
        >
            {/* Definición de gradientes y sombras para morado y rosa */}
            <defs>
                <linearGradient id="purplePinkGradient" x1="15" y1="85" x2="85" y2="15" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#4A154B" /> {/* Morado profundo */}
                    <stop offset="50%" stopColor="#7B2CBF" /> {/* Morado vibrante */}
                    <stop offset="100%" stopColor="#E05297" /> {/* Rosa estética */}
                </linearGradient>
                <linearGradient id="petalGradient" x1="25" y1="40" x2="45" y2="15" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#D946EF" />
                    <stop offset="100%" stopColor="#F472B6" />
                </linearGradient>
                <linearGradient id="dropGradient" x1="42" y1="65" x2="48" y2="55" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#EC4899" />
                    <stop offset="100%" stopColor="#FBCFE8" />
                </linearGradient>
            </defs>

            {/* Círculo base de fondo / silueta de trazo elegante (Morado a Rosa con trazos Negros) */}
            <path
                d="M50 92 C26.8 92 8 73.2 8 50 C8 34.5 16.5 21 29 13.5 M42 10.5 C68.5 10.5 90 31.5 90 57.5 C90 73 81.5 86.5 68.5 91"
                stroke="url(#purplePinkGradient)"
                strokeWidth="3.5"
                strokeLinecap="round"
                fill="none"
            />

            {/* Tallo y hojas del loto en Morado Oscuro / Negro */}
            <path
                d="M20 54 C21 48 24 45 25 38 M25 50 C29 45 31 32 37 25"
                stroke="#2E0833"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
            />
            <path
                d="M17 50 C14 54 13 60 17 64 C21 68 25 61 24 55 Z"
                fill="#4A154B"
                stroke="#1A031D"
                strokeWidth="1.2"
            />

            {/* Flor de Loto (Pétalos Rosas con contornos Morado/Negro) */}
            {/* Pétalo central */}
            <path
                d="M37 26 C33 12 41 12 37 26 Z"
                fill="url(#petalGradient)"
                stroke="#2E0833"
                strokeWidth="1.8"
                strokeLinejoin="round"
            />
            {/* Pétalos izquierdos */}
            <path
                d="M35 27 C23 20 28 32 35 27 Z"
                fill="#D946EF"
                stroke="#2E0833"
                strokeWidth="1.8"
                strokeLinejoin="round"
            />
            <path
                d="M33 29 C18 30 22 41 33 29 Z"
                fill="#EC4899"
                stroke="#2E0833"
                strokeWidth="1.8"
                strokeLinejoin="round"
            />
            {/* Pétalos derechos */}
            <path
                d="M39 27 C51 20 46 32 39 27 Z"
                fill="#F472B6"
                stroke="#2E0833"
                strokeWidth="1.8"
                strokeLinejoin="round"
            />
            <path
                d="M41 29 C56 30 52 41 41 29 Z"
                fill="#FBCFE8"
                stroke="#2E0833"
                strokeWidth="1.8"
                strokeLinejoin="round"
            />

            {/* Cabello y silueta del Rostro (Fluyendo en tonos Morado, Negro y Rosa) */}
            <path
                d="M37 26 C45 28 56 32 60 41 C64 48 50 56 46 64 C42 71 39 80 48 88"
                stroke="url(#purplePinkGradient)"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
            />

            <path
                d="M44 32 C54 35 66 43 66 54 C66 62 60 67 58 74 C56 79 51 86 51 88"
                stroke="#1A031D"
                strokeWidth="2.5"
                strokeLinecap="round"
                fill="none"
            />

            {/* Perfil del rostro (Femenino, minimalista en negro/morado muy oscuro) */}
            <path
                d="M60 41 C62 44 64 47 67 49.5 C70 51.5 72.5 52.5 73.5 54 C74.2 55.2 73 57 71.5 58 C69.5 59.2 69 61 70.5 62.5 C71.5 63.5 70.5 65.5 68 67 C65.5 68.2 64 71 63 74 C61.5 79 58 82 52 83"
                stroke="#111111"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
            />

            {/* Detalle ojo / pestaña cerrada */}
            <path
                d="M62 48.5 C63.5 49.5 66 49.5 67 48"
                stroke="#111111"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
            />

            {/* Gota estética/cosmética en rosado brillante */}
            <path
                d="M47 55 C43 60 43 67 47 67 C51 67 51 60 47 55 Z"
                fill="url(#dropGradient)"
                stroke="#4A154B"
                strokeWidth="1.5"
            />
            <circle cx="48.5" cy="62" r="1" fill="#FFFFFF" />
        </svg>
    );
}