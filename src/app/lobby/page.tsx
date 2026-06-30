"use client";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Fragment } from "react";

export default function LobbyPage() {
  const router = useRouter();

  // Selección de 8 platos populares para la galería
  const popularDishes = [
    { name: "Chaufa de Pollo", file: "CHAUFADEPOLLO.png", desc: "El clásico chaufa con trozos de pollo, cebollita china y el toque de wok secreto de la casa." },
    { name: "Kam Lu Wantán", file: "KAMLUWANTAN.png", desc: "Wantanes crujientes bañados en salsa agridulce de tamarindo con carnes seleccionadas." },
    { name: "Chijaukay", file: "CHIJAUKAY.png", desc: "Trozos de pollo crocante bañados en nuestra salsa especial salada a base de ostión." },
    { name: "Wantán Frito", file: "WANTANFRITO.png", desc: "El acompañamiento perfecto. Crujiente, dorado y relleno de carne selecta." },
    { name: "Tallarín Sam Si", file: "TALLARINSAMSI.png", desc: "Tallarines salteados con tres tipos de carne y verduras frescas del día." },
    { name: "Aeropuerto de Pollo", file: "AEROPUERTODEPOLLO.png", desc: "Fusión perfecta de arroz chaufa, tallarín saltado y frejolito chino saltado en wok." },
    { name: "Chicharrón de Pollo", file: "CHICHARRONDEPOLLO.png", desc: "Trocitos de pollo crocante marinado con especies orientales y limón fresco." },
    { name: "Lomo Saltado", file: "LOMOSALTADO.png", desc: "Lomo fino salteado con cebolla, tomate, ají amarillo y crocantes papas fritas." },
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 md:py-16">
      
      {/* Grid Bento Box - Contenedores Blancos y de Imagen con Contraste */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Tarjeta 1: Restaurante / Delivery (Ocupa 2 columnas de ancho) */}
        <div className="md:col-span-2 bg-white rounded-3xl p-8 shadow-xl flex flex-col md:flex-row gap-8 items-center justify-between min-h-[320px] transition-transform duration-300 hover:scale-[1.01] border border-zinc-100">
          {/* Lado izquierdo - Texto expandido para llenar el espacio */}
          <div className="text-left flex-1">
            <h2 className="text-3xl font-black text-zinc-900 tracking-tight uppercase mb-4">Chifa Restaurante</h2>
            <p className="text-zinc-600 font-medium leading-relaxed mb-6">
              Degusta el auténtico sabor oriental. Pide delivery o revisa nuestra carta online con los mejores platos. Platos a la carta, combos familiares, sopas calientes, bebidas y más. Servicio rápido directo a tu domicilio o para recoger en el local. Preparado al instante con la receta tradicional de la casa y el toque único de Pucallpa.
            </p>
            <div className="text-zinc-500 text-sm font-semibold uppercase tracking-wider space-y-1">
              <p>• Delivery Rápido y Seguro</p>
              <p>• Ingredientes frescos del día</p>
            </div>
          </div>
          
          {/* Lado derecho - Botón Rojo GIGANTE y cuadrado */}
          <div className="flex-shrink-0">
            <button
              onClick={() => router.push("/delivery")}
              className="group relative w-48 h-48 font-bold text-white uppercase tracking-wider rounded-3xl bg-red-500 border-b-[8px] border-red-700 active:border-b-[0px] active:translate-y-[8px] transition-all duration-100 shadow-[0_15px_25px_-10px_rgba(239,68,68,0.8)] focus:outline-none flex flex-col items-center justify-center gap-3 cursor-pointer"
            >
              <span className="absolute inset-0 w-full h-full rounded-3xl bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></span>
              <span className="absolute top-3 left-4 w-8 h-4 rounded-full bg-white/40 blur-[2px] pointer-events-none"></span>
              <svg className="w-12 h-12 animate-pulse" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
              </svg>
              <span className="text-lg font-black tracking-widest drop-shadow-md">Pedir</span>
            </button>
          </div>
        </div>

        {/* Tarjeta 2: Hotel (Ocupa 1 columna de ancho y 2 filas de alto) */}
        <div className="md:row-span-2 bg-white rounded-3xl p-8 shadow-xl flex flex-col justify-between min-h-[450px] md:min-h-full transition-transform duration-300 hover:scale-[1.01] border border-zinc-100">
          {/* Parte superior - Información */}
          <div className="text-left">
            <h2 className="text-2xl font-black text-zinc-900 tracking-tight uppercase mb-4">Khon Wa Hotel</h2>
            <p className="text-zinc-600 font-medium leading-relaxed mb-6">
              Habitaciones matrimoniales, dobles y personales con baño propio, WiFi y room service exclusivo.
            </p>
            {/* TEXTO MOVIDO ARRIBA DEL BOTÓN */}
            <div className="text-zinc-500 text-sm font-bold uppercase tracking-wider space-y-1 mb-6">
              <p>• 35 Habitaciones disponibles</p>
              <p>• Check-in RAPIDO E INTUITIVO</p>
            </div>
          </div>
          
          {/* Parte media/inferior - El botón ocupa todo el espacio hasta el final de la tarjeta */}
          <div className="flex-grow flex items-stretch justify-center">
            <button
              onClick={() => router.push("/hotel")}
              className="group relative w-full min-h-[200px] font-bold text-white uppercase tracking-wider rounded-3xl bg-amber-500 border-b-[8px] border-amber-700 active:border-b-[0px] active:translate-y-[8px] transition-all duration-100 shadow-[0_15px_25px_-10px_rgba(245,158,11,0.7)] focus:outline-none flex flex-col items-center justify-center gap-3 cursor-pointer"
            >
              <span className="absolute inset-0 w-full h-full rounded-3xl bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></span>
              <span className="absolute top-3 left-4 w-8 h-4 rounded-full bg-white/40 blur-[2px] pointer-events-none"></span>
              <svg className="w-12 h-12 animate-pulse" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v16"></path>
              </svg>
              <span className="text-lg font-black tracking-widest drop-shadow-md">Reservar</span>
            </button>
          </div>
        </div>

        {/* Tarjeta 3: Copa Mundial / TV */}
        <div className="relative overflow-hidden rounded-3xl min-h-[260px] shadow-xl transition-transform duration-300 hover:scale-[1.01] border border-zinc-800/10 flex flex-col justify-end p-8 text-white group cursor-pointer">
          <Image
            src="/assets/images/stadium_tv.png"
            alt="Mundial TV"
            fill
            className="object-cover z-0 transition-transform duration-500 group-hover:scale-105"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
          <div className="relative z-20 text-left">
            <h2 className="text-xl font-black tracking-tight uppercase mb-2">Vive el Mundial</h2>
            <p className="text-zinc-200 font-medium text-sm">
              Disfruta los partidos de fútbol en nuestras pantallas gigantes mientras degustas tu chifita favorito.
            </p>
          </div>
        </div>

        {/* Tarjeta 4: Promociones / IMG_MUNDIAL */}
        <div className="relative overflow-hidden rounded-3xl min-h-[260px] shadow-xl transition-transform duration-300 hover:scale-[1.01] border border-zinc-800/10 flex flex-col justify-end p-8 text-white group cursor-pointer">
          <Image
            src="/assets/images/img_mundial.png"
            alt="Promo Futbolera"
            fill
            className="object-cover z-0 transition-transform duration-500 group-hover:scale-105"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
          <div className="relative z-20 text-left">
            <h2 className="text-xl font-black tracking-tight uppercase mb-2">Promo Futbolera</h2>
            <p className="text-zinc-200 font-medium text-sm mb-3">
              1 Pollo Familiar + Papas + Chaufa + Gaseosa a solo S/ 79.00.
            </p>
            <Link href="/promociones" className="text-xs font-bold text-red-400 hover:text-red-300 hover:underline uppercase tracking-wider">
              Ver más promos →
            </Link>
          </div>
        </div>

      </div>

      {/* Marquee Separador Rojo con Ticker Animado */}
      <div className="w-screen relative left-[50%] right-[50%] -mx-[50vw] overflow-hidden bg-[#c0392b] py-3.5 select-none flex my-16 shadow-lg border-y border-red-800">
        <div className="animate-marquee whitespace-nowrap flex text-white font-black tracking-widest text-xs md:text-sm uppercase">
          {[...Array(6)].map((_, idx) => (
            <span key={idx} className="mx-6">
              KHON WA • KHON WA • KHON WA • KHON WA • KHON WA • KHON WA • KHON WA • KHON WA •
            </span>
          ))}
        </div>
      </div>

      {/* Recapitulado de Opciones Ofrecidas (Columnas Sesgadas / Skewed) */}
      <div className="text-left mb-16">
        <div className="flex items-center mb-8">
          <div className="flex-grow border-t-2 border-white/20"></div>
          <span className="flex-shrink mx-6 text-white text-xs md:text-sm font-bold uppercase tracking-[0.3em] select-none">
            Nuestros Servicios
          </span>
          <div className="flex-grow border-t-2 border-white/20"></div>
        </div>

        {/* Versión Escritorio - Columnas Inclinadas que se expanden al Hover (Full Bleed / Ancho Completo) */}
        <div className="hidden md:flex w-screen relative left-[50%] right-[50%] -mx-[50vw] overflow-hidden min-h-[420px] border-y border-zinc-800/20 bg-zinc-950">
          {[
            {
              title: "Delivery Express",
              desc: "Tus platos favoritos calientes y listos en la puerta de tu hogar con rapidez y seguridad.",
              image: "/assets/menu_images/PARRILLAKHONWA.png",
              link: "/delivery",
              actionLabel: "Pedir Ahora"
            },
            {
              title: "Hospedaje Premium",
              desc: "35 habitaciones totalmente equipadas con aire acondicionado, jacuzzi y TV inteligente.",
              image: "/assets/hotel_images/HABITACION_MATRIMONIAL.png",
              link: "/hotel",
              actionLabel: "Reservar"
            },
            {
              title: "Mundial en Vivo",
              desc: "Televisores gigantes en nuestros locales para disfrutar los partidos mientras comes chifa.",
              image: "/assets/images/stadium_tv.png",
              link: "/promociones",
              actionLabel: "Ver Promos"
            },
            {
              title: "Atención 24 Horas",
              desc: "Soporte y room service en hotel disponible a cualquier hora del día para tu comodidad.",
              image: "/assets/images/hotel_reception.png",
              link: "/lobby",
              actionLabel: "Contactar"
            }
          ].map((svc, idx) => (
            <div
              key={svc.title}
              onClick={() => router.push(svc.link)}
              className="group relative flex-1 hover:flex-[1.8] transition-all duration-500 ease-out overflow-hidden cursor-pointer border-r last:border-r-0 border-zinc-800/30"
              style={{
                transform: "skewX(-10deg) scale(1.02)",
                marginLeft: idx === 0 ? "-30px" : "-10px",
                marginRight: idx === 3 ? "-30px" : "-10px",
              }}
            >
              {/* Imagen de fondo (dentro del unskew) */}
              <div
                className="absolute inset-0 w-[145%] h-full"
                style={{
                  transform: "skewX(10deg) scale(1.25)",
                  left: "-22.5%",
                }}
              >
                <Image
                  src={svc.image}
                  alt={svc.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority
                />
              </div>

              {/* Degradado más fuerte directamente en el contenedor sesgado */}
              <div className="absolute inset-0 bg-gradient-to-t from-black from-10% via-black/70 via-50% to-black/20 z-10" />

              {/* Texto y Botón - Fuera del unskew, centrado con padding */}
              <div
                className="absolute inset-0 z-20 flex flex-col justify-end text-center px-8 pb-8"
                style={{ transform: "skewX(10deg)" }}
              >
                <h3 className="text-lg font-black text-white uppercase tracking-wide mb-2 drop-shadow-lg">{svc.title}</h3>
                <p className="text-zinc-100 text-[11px] font-medium leading-relaxed mx-auto max-w-[220px] drop-shadow-lg">
                  {svc.desc}
                </p>
                
                {/* Botón que aparece al hover */}
                <div className="mt-4 opacity-0 max-h-0 overflow-hidden group-hover:opacity-100 group-hover:max-h-[60px] transition-all duration-500 ease-out">
                  <button className="px-5 py-2.5 bg-red-600 hover:bg-red-500 active:bg-red-700 text-white text-[11px] font-black uppercase tracking-wider rounded-xl transition duration-150 cursor-pointer shadow-lg">
                    {svc.actionLabel}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Versión Móvil - Tarjetas apiladas simples */}
        <div className="md:hidden flex flex-col gap-4">
          {[
            {
              title: "Delivery Express",
              desc: "Tus platos favoritos calientes y listos en la puerta de tu hogar con rapidez y seguridad.",
              image: "/assets/menu_images/PARRILLAKHONWA.png",
              link: "/delivery",
              actionLabel: "Pedir Ahora"
            },
            {
              title: "Hospedaje Premium",
              desc: "35 habitaciones totalmente equipadas con aire acondicionado, jacuzzi y TV inteligente.",
              image: "/assets/hotel_images/HABITACION_MATRIMONIAL.png",
              link: "/hotel",
              actionLabel: "Reservar"
            },
            {
              title: "Mundial en Vivo",
              desc: "Televisores gigantes en nuestros locales para disfrutar los partidos mientras comes chifa.",
              image: "/assets/images/stadium_tv.png",
              link: "/promociones",
              actionLabel: "Ver Promos"
            },
            {
              title: "Atención 24 Horas",
              desc: "Soporte y room service en hotel disponible a cualquier hora del día para tu comodidad.",
              image: "/assets/images/hotel_reception.png",
              link: "/lobby",
              actionLabel: "Contactar"
            }
          ].map((svc) => (
            <div
              key={svc.title}
              onClick={() => router.push(svc.link)}
              className="relative overflow-hidden rounded-2xl min-h-[200px] flex flex-col justify-end p-6 text-white group cursor-pointer shadow-md"
            >
              <Image
                src={svc.image}
                alt={svc.title}
                fill
                className="object-cover z-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent z-10" />
              <div className="relative z-20 text-left">
                <h3 className="text-lg font-black uppercase mb-1">{svc.title}</h3>
                <p className="text-zinc-200 text-xs mb-4 font-medium">{svc.desc}</p>
                <button className="px-4 py-2 bg-red-600 text-white text-[10px] font-black uppercase tracking-wider rounded-lg">
                  {svc.actionLabel}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Explora Nuestros Platillos */}
      <div className="text-left">
        <div className="flex items-center mb-8">
          <div className="flex-grow border-t-2 border-white/20"></div>
          <span className="flex-shrink mx-6 text-white text-xs md:text-sm font-bold uppercase tracking-[0.3em] select-none">
            Explora nuestros platillos
          </span>
          <div className="flex-grow border-t-2 border-white/20"></div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {popularDishes.map((dish) => (
            <div key={dish.name} className="bg-zinc-900/40 border border-zinc-800/60 rounded-3xl overflow-hidden flex flex-col justify-between group transition-transform duration-300 hover:scale-[1.02]">
              {/* Imagen del plato */}
              <div className="relative w-full aspect-square bg-zinc-950">
                <Image
                  src={`/assets/menu_images/${dish.file}`}
                  alt={dish.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              
              {/* Info del plato */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-black text-white uppercase mb-2 tracking-tight">{dish.name}</h3>
                  <p className="text-zinc-400 text-xs font-medium leading-relaxed">{dish.desc}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-zinc-800/50">
                  <button
                    onClick={() => router.push("/delivery")}
                    className="w-full py-2.5 bg-red-600 hover:bg-red-500 active:bg-red-700 text-white font-black text-xs uppercase tracking-wider rounded-xl transition duration-150 cursor-pointer"
                  >
                    Pedir Ahora
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>

    </div>
  );
}
