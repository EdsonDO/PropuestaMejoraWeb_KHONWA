"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { hotelRooms } from "./hotelData";

const carouselImages = [
  "/assets/hotel_images/Captura de pantalla 2026-06-29 215021.png",
  "/assets/hotel_images/Captura de pantalla 2026-06-29 215037.png",
  "/assets/hotel_images/Captura de pantalla 2026-06-29 215115.png",
  "/assets/hotel_images/Captura de pantalla 2026-06-29 215143.png"
];

export default function HotelLobbyPage() {
  const router = useRouter();
  const [carouselIndex, setCarouselIndex] = useState(0);

  // Auto-rotar carrusel cada 4 segundos
  useEffect(() => {
    const timer = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % carouselImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handlePrevCarousel = () => {
    setCarouselIndex((prev) => (prev === 0 ? carouselImages.length - 1 : prev - 1));
  };

  const handleNextCarousel = () => {
    setCarouselIndex((prev) => (prev + 1) % carouselImages.length);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 md:py-20 space-y-16">
      
      {/* 1. HERO SECTION: Bienvenida y Logo del Hotel Centrado */}
      <div className="flex flex-col items-center text-center space-y-6 max-w-3xl mx-auto">
        <div className="relative w-full max-w-[800px] h-[350px] animate-confirmPop">
          <Image
            src="/assets/images/logo_hotelKW.png"
            alt="Logo Hotel Khon Wa"
            fill
            className="object-contain"
            priority
          />
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight leading-none">
          Elegancia, Seguridad <br />y Descanso Superior
        </h1>
        <p className="text-zinc-400 text-sm font-semibold leading-relaxed">
          Descubre un nuevo concepto de hospedaje de 5 pisos en la ciudad. Tecnología de acceso inteligente, vigilancia continua y habitaciones totalmente equipadas para que disfrutes del mundial y descanses como te mereces.
        </p>
      </div>

      {/* 2. BENTO GRID: Atributos y Características del Hotel (Contenedores Blancos) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Celda 1: Seguridad y Vigilancia (Ocupa 2 columnas en desktop) */}
        <div className="md:col-span-2 bg-white rounded-3xl p-8 shadow-lg border border-zinc-100 flex flex-row justify-between items-start gap-6 min-h-[220px] text-left group hover:shadow-2xl transition-all duration-300">
          <div className="flex flex-col justify-between self-stretch flex-1">
            <div className="space-y-3">
              <h3 className="text-zinc-900 font-black text-lg uppercase tracking-tight">Seguridad & Vigilancia 24/7</h3>
              <p className="text-zinc-500 text-xs font-semibold leading-relaxed max-w-xl">
                Garantizamos tu tranquilidad absoluta. Contamos con cámaras de seguridad de alta resolución y vigilancia activa en pasillos y accesos las 24 horas del día.
              </p>
            </div>
            <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest pt-4">Control de accesos permanente</span>
          </div>
          <svg className="w-20 h-20 text-zinc-950 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
          </svg>
        </div>

        {/* Celda 2: Llaves Inteligentes RFID */}
        <div className="bg-white rounded-3xl p-8 shadow-lg border border-zinc-100 flex flex-row justify-between items-start gap-6 min-h-[220px] text-left group hover:shadow-2xl transition-all duration-300">
          <div className="flex flex-col justify-between self-stretch flex-1">
            <div className="space-y-3">
              <h3 className="text-zinc-900 font-black text-lg uppercase tracking-tight">Acceso RFID y Puertas</h3>
              <p className="text-zinc-500 text-xs font-semibold leading-relaxed">
                Puertas automatizadas con tecnología de lectura de tarjetas RFID para un ingreso rápido, privado y seguro.
              </p>
            </div>
            <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest pt-4">RFID Card Technology</span>
          </div>
          <svg className="w-20 h-20 text-zinc-950 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <rect x="3" y="4" width="18" height="16" rx="2" ry="2"></rect>
            <line x1="7" y1="8" x2="17" y2="8"></line>
            <line x1="7" y1="12" x2="17" y2="12"></line>
            <line x1="7" y1="16" x2="13" y2="16"></line>
          </svg>
        </div>

        {/* Celda 3: Estructura del Edificio */}
        <div className="bg-white rounded-3xl p-8 shadow-lg border border-zinc-100 flex flex-row justify-between items-start gap-6 min-h-[220px] text-left group hover:shadow-2xl transition-all duration-300">
          <div className="flex flex-col justify-between self-stretch flex-1">
            <div className="space-y-3">
              <h3 className="text-zinc-900 font-black text-lg uppercase tracking-tight">Edificio de 5 Pisos</h3>
              <p className="text-zinc-500 text-xs font-semibold leading-relaxed">
                Infraestructura antisísmica de 5 niveles con diseño moderno, pasillos amplios y aislamiento de ruido exterior.
              </p>
            </div>
            <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest pt-4">Confort acústico</span>
          </div>
          <svg className="w-20 h-20 text-zinc-950 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <path d="M3 21h18"></path>
            <path d="M9 21V9a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v12"></path>
            <path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16"></path>
          </svg>
        </div>

        {/* Celda 4: Equipamiento Tecnológico de las Habitaciones (Ocupa 2 columnas) */}
        <div className="md:col-span-2 bg-white rounded-3xl p-8 shadow-lg border border-zinc-100 flex flex-row justify-between items-start gap-6 min-h-[220px] text-left group hover:shadow-2xl transition-all duration-300">
          <div className="flex flex-col justify-between self-stretch flex-1">
            <div className="space-y-3">
              <h3 className="text-zinc-900 font-black text-lg uppercase tracking-tight">Equipamiento Premium</h3>
              <p className="text-zinc-500 text-xs font-semibold leading-relaxed max-w-xl">
                Todas nuestras habitaciones están equipadas con Tablets de Servicio directo al lobby, Wifi de alta velocidad gratuito, TV OLED para que disfrutes los partidos del mundial, equipo de sonido, aire acondicionado (AC) y frigobar completo stockeado con bebidas y snacks (pago en caja).
              </p>
            </div>
            <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest pt-4">Habitaciones inteligentes</span>
          </div>
          <svg className="w-20 h-20 text-zinc-950 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
            <line x1="8" y1="21" x2="16" y2="21"></line>
            <line x1="12" y1="17" x2="12" y2="21"></line>
          </svg>
        </div>
      </div>

      {/* 3. SECCIÓN DE HABITACIONES */}
      <div className="space-y-8 text-left">
        <div className="flex items-center">
          <div className="w-2.5 h-6 bg-red-600 rounded-full mr-3"></div>
          <h2 className="text-2xl font-black text-white uppercase tracking-wider">Nuestras Habitaciones</h2>
          <div className="flex-grow border-t border-zinc-900 ml-4"></div>
        </div>

        {/* Grilla de Habitaciones */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {hotelRooms.map((room) => (
            <div
              key={room.id}
              className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-zinc-100 flex flex-col justify-between min-h-[480px] group"
            >
              {/* Contenedor de Imagen */}
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-zinc-100">
                <Image
                  src={room.image}
                  alt={room.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority
                />
                
                {/* Badge de Precio */}
                <div className="absolute bottom-4 left-4 bg-zinc-950/80 backdrop-blur-md px-4 py-2 rounded-xl text-white font-black text-sm tracking-tight shadow-md border border-zinc-800">
                  S/ {room.price.toFixed(2)} <span className="text-[10px] text-zinc-400 font-semibold uppercase tracking-wider">/ noche</span>
                </div>
              </div>

              {/* Detalles y Amenidades */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <h3 className="text-zinc-900 font-black text-xl uppercase tracking-tight group-hover:text-red-600 transition-colors">
                    {room.name}
                  </h3>
                  <p className="text-zinc-500 text-xs font-semibold leading-relaxed line-clamp-3">
                    {room.desc}
                  </p>
                  
                  {/* Lista de Amenidades en Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {room.amenities.map((amenity, idx) => (
                      <span
                        key={idx}
                        className="bg-zinc-50 border border-zinc-150/80 text-zinc-600 px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-tight"
                      >
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Botón de Acción */}
                <button
                  onClick={() => router.push(`/hotel/${room.id}`)}
                  className="w-full py-4 bg-zinc-900 hover:bg-red-600 text-white font-black uppercase tracking-wider text-xs rounded-2xl transition duration-200 active:translate-y-[2px] shadow-sm cursor-pointer"
                >
                  Ver Detalles y Reservar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. SECCIÓN CARRUSEL DE IMÁGENES SOBRANTES */}
      <div className="space-y-8 text-left pt-6">
        <div className="flex items-center">
          <div className="w-2.5 h-6 bg-red-600 rounded-full mr-3"></div>
          <h2 className="text-2xl font-black text-white uppercase tracking-wider">
            Elígenos! Somos un hotel céntrico ubicado cerca de muchos lugares de interés
          </h2>
          <div className="flex-grow border-t border-zinc-900 ml-4"></div>
        </div>

        {/* Carrusel Deslizante */}
        <div className="relative w-full aspect-[21/9] rounded-3xl overflow-hidden shadow-2xl border border-zinc-900 group">
          {/* Imágenes */}
          <div className="relative w-full h-full bg-zinc-950">
            <Image
              src={carouselImages[carouselIndex]}
              alt="Instalaciones del Hotel"
              fill
              className="object-cover transition-opacity duration-700 ease-in-out"
              priority
            />
          </div>

          {/* Flecha Izquierda */}
          <button
            onClick={handlePrevCarousel}
            className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-zinc-950/70 hover:bg-red-600 text-white rounded-full flex items-center justify-center cursor-pointer transition-all border border-zinc-800 opacity-0 group-hover:opacity-100"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>

          {/* Flecha Derecha */}
          <button
            onClick={handleNextCarousel}
            className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-zinc-950/70 hover:bg-red-600 text-white rounded-full flex items-center justify-center cursor-pointer transition-all border border-zinc-800 opacity-0 group-hover:opacity-100"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>

          {/* Indicadores de Posición */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2.5">
            {carouselImages.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCarouselIndex(idx)}
                className={`w-3 h-3 rounded-full transition-all duration-350 ${
                  carouselIndex === idx ? "bg-red-600 w-8" : "bg-white/40 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
