"use client";
import Image from "next/image";
import Link from "next/link";

export default function PromocionesPage() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center p-6 gap-8 select-none">
      {/* Contenedor de Imagen Muy Grande */}
      <div className="relative w-full max-w-[700px] h-[300px] md:h-[450px] animate-confirmPop">
        <Image
          src="/assets/images/underconstruction.png"
          alt="Promociones - En Construcción"
          fill
          className="object-contain"
          priority
        />
      </div>

      {/* Texto de Advertencia */}
      <div className="space-y-4">
        <p className="text-zinc-400 font-black text-xl md:text-2xl uppercase tracking-widest animate-pulse">
          En construcción... Siga circulando.
        </p>
      </div>

      {/* Botón de Retorno */}
      <div>
        <Link
          href="/lobby"
          className="px-8 py-3.5 bg-red-600 hover:bg-red-500 active:bg-red-700 text-white font-black text-xs uppercase tracking-wider rounded-2xl transition duration-150 shadow-lg shadow-red-650/20 active:translate-y-[2px] inline-block"
        >
          Volver al Lobby
        </Link>
      </div>
    </div>
  );
}
