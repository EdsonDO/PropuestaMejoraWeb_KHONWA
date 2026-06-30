"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import { hotelRooms, HotelRoom } from "../hotelData";

// Disponibilidad hardcodeada de habitaciones por tipo
const roomsAvailability: { [key: string]: { number: string; available: boolean }[] } = {
  standard: [
    { number: "101", available: true },
    { number: "102", available: false },
    { number: "103", available: true },
    { number: "201", available: false },
    { number: "202", available: true },
    { number: "203", available: true },
    { number: "301", available: false },
    { number: "302", available: false },
    { number: "303", available: true }
  ],
  double: [
    { number: "104", available: true },
    { number: "105", available: false },
    { number: "106", available: true },
    { number: "204", available: false },
    { number: "205", available: true },
    { number: "206", available: true },
    { number: "304", available: false },
    { number: "305", available: false },
    { number: "306", available: true }
  ],
  suite: [
    { number: "401", available: true },
    { number: "402", available: false },
    { number: "403", available: true },
    { number: "501", available: false },
    { number: "502", available: true },
    { number: "503", available: false }
  ]
};

export default function HotelRoomDetailPage() {
  const router = useRouter();
  const params = useParams();
  const roomId = params.id as string;
  
  const [room, setRoom] = useState<HotelRoom | null>(null);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("1");
  const [nights, setNights] = useState(1);
  const [selectedRoomNumber, setSelectedRoomNumber] = useState<string | null>(null);

  useEffect(() => {
    const foundRoom = hotelRooms.find((r) => r.id === roomId);
    if (foundRoom) {
      setRoom(foundRoom);
    } else {
      router.push("/hotel");
    }
  }, [roomId, router]);

  // Calcular cantidad de noches cuando cambian las fechas de forma segura (zona horaria local)
  useEffect(() => {
    if (checkIn && checkOut) {
      const [y1, m1, d1] = checkIn.split("-").map(Number);
      const [y2, m2, d2] = checkOut.split("-").map(Number);
      const date1 = new Date(y1, m1 - 1, d1);
      const date2 = new Date(y2, m2 - 1, d2);
      const diffTime = date2.getTime() - date1.getTime();
      const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
      setNights(diffDays > 0 ? diffDays : 1);
    }
  }, [checkIn, checkOut]);

  // Obtener fecha mínima de check-out (check-in + 1 día)
  const getCheckoutMinDate = () => {
    if (!checkIn) return new Date().toISOString().split("T")[0];
    const [y, m, d] = checkIn.split("-").map(Number);
    const nextDay = new Date(y, m - 1, d + 1);
    const nextY = nextDay.getFullYear();
    const nextM = String(nextDay.getMonth() + 1).padStart(2, "0");
    const nextD = String(nextDay.getDate()).padStart(2, "0");
    return `${nextY}-${nextM}-${nextD}`;
  };

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!room || !checkIn || !checkOut || !selectedRoomNumber) return;

    // Guardar detalles de la reserva en localStorage para el checkout
    const bookingDetails = {
      room,
      checkIn,
      checkOut,
      guests,
      nights,
      selectedRoomNumber,
      totalCost: room.price * nights
    };

    localStorage.setItem("hotel_booking", JSON.stringify(bookingDetails));
    router.push("/hotel/checkout");
  };

  if (!room) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <p className="text-white font-bold animate-pulse">Cargando habitación...</p>
      </div>
    );
  }

  const totalCost = room.price * nights;
  const availableRooms = roomsAvailability[roomId] || [];

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 md:py-24">
      
      {/* Botón Volver */}
      <div className="text-left mb-8">
        <Link href="/hotel" className="inline-flex items-center gap-2 text-zinc-400 hover:text-white font-bold uppercase tracking-wider text-xs transition">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          Volver a Habitaciones
        </Link>
      </div>

      {/* Grid de Detalle */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
        
        {/* Columna Izquierda: Información de Habitación (Contenedor Blanco) */}
        <div className="lg:col-span-3 bg-white rounded-3xl overflow-hidden shadow-xl border border-zinc-100 flex flex-col justify-between text-left">
          {/* Imagen de Habitación */}
          <div className="relative w-full aspect-[16/10] bg-zinc-50">
            <Image
              src={room.image}
              alt={room.name}
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="p-8 space-y-6">
            <div className="space-y-2">
              <h1 className="text-3xl font-black text-zinc-900 uppercase tracking-tight leading-none">
                {room.name}
              </h1>
              <span className="inline-block text-red-600 font-black text-2xl">
                S/ {room.price.toFixed(2)} <span className="text-xs text-zinc-500 font-semibold uppercase tracking-wider">/ noche</span>
              </span>
            </div>

            <p className="text-zinc-600 text-sm font-semibold leading-relaxed">
              {room.desc}
            </p>

            <div className="space-y-4 pt-4 border-t border-zinc-100">
              <h3 className="text-zinc-950 font-black text-xs uppercase tracking-wider">Equipamiento e Incluidos</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {room.amenities.map((amenity, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-zinc-700 text-xs font-semibold">
                    <svg className="w-5 h-5 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Columna Derecha: Formulario de Reserva y Disponibilidad (Contenedor Oscuro) */}
        <div className="lg:col-span-2 bg-zinc-900/60 border border-zinc-800/80 rounded-3xl p-6 text-left shadow-xl sticky top-24 space-y-6">
          <div>
            <h3 className="text-white font-black text-lg uppercase tracking-wider mb-6 border-b border-zinc-800 pb-3">
              Detalles de Reserva
            </h3>

            <form onSubmit={handleBooking} className="space-y-5">
              {/* Check-In */}
              <div className="space-y-2">
                <label className="block text-[10px] font-black text-zinc-400 tracking-wider uppercase">Fecha de Ingreso (Check-In)</label>
                <input
                  type="date"
                  required
                  min={new Date().toISOString().split("T")[0]}
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  onClick={(e) => {
                    try {
                      e.currentTarget.showPicker();
                    } catch (err) {}
                  }}
                  className="w-full px-4 py-3 bg-zinc-950/85 border border-zinc-800 rounded-xl text-white font-medium focus:outline-none focus:border-red-500 transition-all cursor-pointer"
                />
              </div>

              {/* Check-Out */}
              <div className="space-y-2">
                <label className="block text-[10px] font-black text-zinc-400 tracking-wider uppercase">Fecha de Salida (Check-Out)</label>
                <input
                  type="date"
                  required
                  min={getCheckoutMinDate()}
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  onClick={(e) => {
                    try {
                      e.currentTarget.showPicker();
                    } catch (err) {}
                  }}
                  className="w-full px-4 py-3 bg-zinc-950/85 border border-zinc-800 rounded-xl text-white font-medium focus:outline-none focus:border-red-500 transition-all cursor-pointer"
                />
              </div>

              {/* Número de huéspedes */}
              <div className="space-y-2">
                <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider">Número de Huéspedes</label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full px-4 py-3 bg-zinc-950/80 border border-zinc-800 rounded-xl text-white font-medium focus:outline-none focus:border-red-500 transition-all cursor-pointer"
                >
                  <option value="1">1 Huésped</option>
                  <option value="2">2 Huéspedes</option>
                  <option value="3">3 Huéspedes</option>
                  <option value="4">4 Huéspedes</option>
                </select>
              </div>

              {/* 5. SECCIÓN: DISPONIBILIDAD DE HABITACIONES */}
              <div className="space-y-3 pt-2">
                <label className="block text-[10px] font-black text-zinc-400 uppercase tracking-wider">
                  Disponibilidad de Habitaciones (Selecciona una libre)
                </label>
                
                {/* Cuadrícula de habitaciones */}
                <div className="grid grid-cols-3 gap-3">
                  {availableRooms.map((r) => (
                    <button
                      key={r.number}
                      type="button"
                      disabled={!r.available}
                      onClick={() => setSelectedRoomNumber(r.number)}
                      className={`py-3.5 rounded-xl text-xs font-black uppercase transition-all select-none border border-transparent ${
                        r.available
                          ? selectedRoomNumber === r.number
                            ? "bg-white text-zinc-950 shadow-md font-black ring-2 ring-red-500 scale-[1.02] cursor-pointer"
                            : "bg-green-600 hover:bg-green-500 text-white cursor-pointer active:scale-95"
                          : "bg-red-600 text-white opacity-40 cursor-not-allowed"
                      }`}
                    >
                      Hab. {r.number}
                    </button>
                  ))}
                </div>
              </div>

              {/* Totalizador */}
              <div className="pt-4 border-t border-zinc-800 space-y-2">
                <div className="flex justify-between text-xs text-zinc-400 font-bold uppercase">
                  <span>Precio por Noche</span>
                  <span>S/ {room.price.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs text-zinc-400 font-bold uppercase">
                  <span>Noches</span>
                  <span>{nights} {nights === 1 ? "noche" : "noches"}</span>
                </div>
                {selectedRoomNumber && (
                  <div className="flex justify-between text-xs text-zinc-400 font-bold uppercase">
                    <span>Habitación Seleccionada</span>
                    <span className="text-white font-black">Hab. {selectedRoomNumber}</span>
                  </div>
                )}
                <div className="flex justify-between text-base text-white font-black uppercase pt-3 border-t border-zinc-850">
                  <span>Total Estimado</span>
                  <span className="text-red-500">S/ {totalCost.toFixed(2)}</span>
                </div>
              </div>

              {/* Botón Reservar (Deshabilitado hasta que elija una habitación disponible) */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={!selectedRoomNumber || !checkIn || !checkOut}
                  className={`w-full group relative py-4 font-bold text-white uppercase tracking-wider rounded-2xl border-b-[8px] transition-all duration-100 flex items-center justify-center gap-2 select-none ${
                    selectedRoomNumber && checkIn && checkOut
                      ? "bg-red-600 border-red-800 active:border-b-[0px] active:translate-y-[8px] shadow-[0_12px_20px_-8px_rgba(239,68,68,0.6)] cursor-pointer"
                      : "bg-zinc-800 border-zinc-900 text-zinc-500 cursor-not-allowed opacity-50"
                  }`}
                >
                  {selectedRoomNumber && checkIn && checkOut && (
                    <>
                      <span className="absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></span>
                      <span className="absolute top-2 left-3 w-6 h-3 rounded-full bg-white/40 blur-[2px] pointer-events-none"></span>
                    </>
                  )}
                  <span className="relative drop-shadow-md">
                    {selectedRoomNumber ? "Proceder a Reservar" : "Selecciona Habitación"}
                  </span>
                </button>
              </div>

            </form>
          </div>
        </div>

      </div>

    </div>
  );
}
