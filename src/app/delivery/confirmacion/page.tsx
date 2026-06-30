"use client";
import Link from "next/link";

export default function DeliveryConfirmacionPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] px-4">
      {/* Celda Blanca de Confirmación */}
      <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl flex flex-col items-center justify-between text-center border border-zinc-100 gap-6 animate-confirmPop">
        
        {/* Burbuja con Check Animado */}
        <div className="w-24 h-24 rounded-full bg-green-50 border-2 border-green-200 flex items-center justify-center shadow-lg relative overflow-hidden animate-bubblePop">
          {/* Fondo destellante interno */}
          <div className="absolute inset-0 bg-gradient-to-tr from-green-150/10 to-transparent"></div>
          
          {/* Checkmark SVG con animación de dibujo */}
          <svg className="w-12 h-12 text-green-600 filter drop-shadow-sm" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <polyline points="20 6 9 17 4 12" className="checkmark-path"></polyline>
          </svg>
        </div>

        {/* Textos */}
        <div className="space-y-2">
          <h1 className="text-3xl font-black text-zinc-900 uppercase tracking-wider">¡HECHO!</h1>
          <p className="text-zinc-500 text-sm font-semibold leading-relaxed max-w-[280px] mx-auto">
            Su pedido llegará en un estimado de <span className="text-zinc-900 font-bold">45 minutos</span>.
          </p>
        </div>

        {/* Botón para volver */}
        <div className="w-full pt-2">
          <Link
            href="/lobby"
            className="w-full block py-4 bg-red-600 hover:bg-red-500 active:bg-red-700 text-white font-bold uppercase tracking-wider text-xs rounded-2xl transition duration-150 shadow-lg shadow-red-600/20 text-center active:translate-y-[2px]"
          >
            Volver al Inicio (Lobby)
          </Link>
        </div>
      </div>

      {/* Estilos locales para las animaciones premium */}
      <style jsx global>{`
        @keyframes confirmPop {
          0% {
            transform: scale(0.9);
            opacity: 0;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
        @keyframes bubblePop {
          0% {
            transform: scale(0);
          }
          70% {
            transform: scale(1.15);
          }
          100% {
            transform: scale(1);
          }
        }
        @keyframes checkDraw {
          to {
            stroke-dashoffset: 0;
          }
        }
        .animate-confirmPop {
          animation: confirmPop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
        .animate-bubblePop {
          animation: bubblePop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) 0.2s forwards;
          transform: scale(0); /* Estado inicial antes de la animación */
        }
        .checkmark-path {
          stroke-dasharray: 50;
          stroke-dashoffset: 50;
          animation: checkDraw 0.4s ease-in-out 0.7s forwards;
        }
      `}</style>
    </div>
  );
}
