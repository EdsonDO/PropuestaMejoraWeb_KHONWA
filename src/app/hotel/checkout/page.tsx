"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import LoadingScreen from "@/components/LoadingScreen";

interface BookingDetails {
  room: {
    id: string;
    name: string;
    price: number;
    image: string;
    desc: string;
  };
  checkIn: string;
  checkOut: string;
  guests: string;
  nights: number;
  selectedRoomNumber: string;
  totalCost: number;
}

export default function HotelCheckoutPage() {
  const router = useRouter();
  const [booking, setBooking] = useState<BookingDetails | null>(null);
  const [processing, setProcessing] = useState(false);

  // Form states
  const [name, setName] = useState("");
  const [dni, setDni] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("recepcion");

  // Tarjeta states (para simular el rellenado en vivo)
  const [cardNumber, setCardNumber] = useState("");
  const [cardHolder, setCardHolder] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [cardBrand, setCardBrand] = useState("visa");

  useEffect(() => {
    const savedBooking = localStorage.getItem("hotel_booking");
    if (savedBooking) {
      try {
        setBooking(JSON.parse(savedBooking));
      } catch (e) {
        console.error(e);
      }
    } else {
      router.push("/hotel");
    }
  }, [router]);

  // Formatear el número de tarjeta (grupos de 4)
  const handleCardNumberChange = (value: string) => {
    const cleanValue = value.replace(/\D/g, "").slice(0, 16);
    const formatted = cleanValue.replace(/(\d{4})(?=\d)/g, "$1 ");
    setCardNumber(formatted);
    
    // Detectar franquicia básica
    if (cleanValue.startsWith("4")) {
      setCardBrand("visa");
    } else if (cleanValue.startsWith("5")) {
      setCardBrand("mastercard");
    } else {
      setCardBrand("visa");
    }
  };

  // Formatear fecha de expiración (MM/YY)
  const handleExpiryChange = (value: string) => {
    const cleanValue = value.replace(/\D/g, "").slice(0, 4);
    if (cleanValue.length >= 3) {
      setCardExpiry(`${cleanValue.slice(0, 2)}/${cleanValue.slice(2, 4)}`);
    } else {
      setCardExpiry(cleanValue);
    }
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!booking || !name || !dni || !email || !phone) return;
    
    // Si elige tarjeta, validar inputs
    if (paymentMethod === "tarjeta") {
      if (cardNumber.length < 19 || !cardHolder || cardExpiry.length < 5 || cardCvv.length < 3) {
        alert("Por favor completa los datos de tu tarjeta de crédito.");
        return;
      }
    }

    setProcessing(true);
  };

  const handleFinishBooking = () => {
    localStorage.removeItem("hotel_booking");
    router.push("/hotel/confirmacion");
  };

  if (processing) {
    return <LoadingScreen duration={4000} onFinish={handleFinishBooking} />;
  }

  if (!booking) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <p className="text-white font-bold animate-pulse">Cargando detalles de reserva...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 md:py-24">
      
      {/* Botón de retroceso */}
      <div className="text-left mb-8">
        <Link href={`/hotel/${booking.room.id}`} className="inline-flex items-center gap-2 text-zinc-400 hover:text-white font-bold uppercase tracking-wider text-xs transition">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          Volver a Detalle
        </Link>
      </div>

      {/* Grid de dos columnas para el checkout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Lado izquierdo: Formulario del Huésped y Pago (Contenedor Blanco) */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-xl border border-zinc-100 text-left space-y-8">
          
          {/* Datos Personales */}
          <div>
            <h2 className="text-2xl font-black text-zinc-900 uppercase tracking-tight mb-6 pb-3 border-b border-zinc-100">
              Datos del Huésped Titular
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Nombre */}
              <div className="space-y-2">
                <label className="block text-xs font-black text-zinc-700 uppercase tracking-wider">Nombre Completo</label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Carlos Mendoza"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-950 font-medium placeholder-zinc-400 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all"
                />
              </div>

              {/* DNI o Pasaporte */}
              <div className="space-y-2">
                <label className="block text-xs font-black text-zinc-700 uppercase tracking-wider">Documento de Identidad (DNI/C.E.)</label>
                <input
                  type="text"
                  required
                  placeholder="Ej. 76543210"
                  value={dni}
                  onChange={(e) => setDni(e.target.value)}
                  className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-950 font-medium placeholder-zinc-400 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              {/* Email */}
              <div className="space-y-2">
                <label className="block text-xs font-black text-zinc-700 uppercase tracking-wider">Correo Electrónico</label>
                <input
                  type="email"
                  required
                  placeholder="Ej. carlos@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-950 font-medium placeholder-zinc-400 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all"
                />
              </div>

              {/* Teléfono */}
              <div className="space-y-2">
                <label className="block text-xs font-black text-zinc-700 uppercase tracking-wider">Número de Celular</label>
                <input
                  type="tel"
                  required
                  placeholder="Ej. 987654321"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-950 font-medium placeholder-zinc-400 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all"
                />
              </div>
            </div>
          </div>

          {/* Opciones de Pago */}
          <div>
            <h2 className="text-2xl font-black text-zinc-900 uppercase tracking-tight mb-6 pb-3 border-b border-zinc-100">
              Forma de Pago
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Opción 1: Recepción */}
              <label className={`flex items-center gap-3 p-4 border rounded-xl cursor-pointer transition ${
                paymentMethod === "recepcion" ? "border-red-500 bg-red-50/50 text-red-700" : "border-zinc-200 bg-zinc-50 text-zinc-600"
              }`}>
                <input
                  type="radio"
                  name="payment"
                  value="recepcion"
                  checked={paymentMethod === "recepcion"}
                  onChange={() => setPaymentMethod("recepcion")}
                  className="accent-red-600 w-4 h-4"
                />
                <div>
                  <span className="font-bold text-sm block">En Recepción</span>
                  <span className="text-[10px] text-zinc-500 font-semibold block">Paga al hacer Check-In</span>
                </div>
              </label>

              {/* Opción 2: Tarjeta */}
              <label className={`flex items-center gap-3 p-4 border rounded-xl cursor-pointer transition ${
                paymentMethod === "tarjeta" ? "border-red-500 bg-red-50/50 text-red-700" : "border-zinc-200 bg-zinc-50 text-zinc-600"
              }`}>
                <input
                  type="radio"
                  name="payment"
                  value="tarjeta"
                  checked={paymentMethod === "tarjeta"}
                  onChange={() => setPaymentMethod("tarjeta")}
                  className="accent-red-600 w-4 h-4"
                />
                <div>
                  <span className="font-bold text-sm block">Tarjeta de Crédito</span>
                  <span className="text-[10px] text-zinc-500 font-semibold block">Pago en línea seguro</span>
                </div>
              </label>

              {/* Opción 3: Transferencia */}
              <label className={`flex items-center gap-3 p-4 border rounded-xl cursor-pointer transition ${
                paymentMethod === "transferencia" ? "border-red-500 bg-red-50/50 text-red-700" : "border-zinc-200 bg-zinc-50 text-zinc-600"
              }`}>
                <input
                  type="radio"
                  name="payment"
                  value="transferencia"
                  checked={paymentMethod === "transferencia"}
                  onChange={() => setPaymentMethod("transferencia")}
                  className="accent-red-600 w-4 h-4"
                />
                <div>
                  <span className="font-bold text-sm block">Yape o Transferencia</span>
                  <span className="text-[10px] text-zinc-500 font-semibold block">Envío de voucher posterior</span>
                </div>
              </label>
            </div>

            {/* SECCIÓN INTERACTIVA DE TARJETA EN VIVO (Se muestra solo si selecciona 'tarjeta') */}
            {paymentMethod === "tarjeta" && (
              <div className="mt-8 space-y-8 animate-confirmPop">
                
                {/* 1. TARJETA SIMULADA PREMIUM (VISTA PREVIA EN VIVO) */}
                <div className="relative w-full max-w-[360px] mx-auto aspect-[1.586/1] bg-gradient-to-tr from-zinc-900 to-zinc-800 rounded-2xl p-6 text-white shadow-2xl flex flex-col justify-between overflow-hidden border border-zinc-700 select-none">
                  {/* Patrón de brillo de fondo */}
                  <div className="absolute -top-1/2 -right-1/4 w-80 h-80 rounded-full bg-white/5 blur-3xl pointer-events-none"></div>
                  
                  {/* Cabecera Tarjeta: Chip & Franquicia */}
                  <div className="flex justify-between items-center">
                    {/* Chip */}
                    <div className="w-11 h-8 rounded bg-gradient-to-tr from-amber-400 to-amber-200 shadow-inner relative">
                      <div className="absolute top-1/2 left-0 right-0 h-[2px] bg-zinc-950/20"></div>
                      <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-zinc-950/20"></div>
                    </div>
                    {/* Marca de la franquicia */}
                    <span className="font-black italic text-lg tracking-tight uppercase">
                      {cardBrand === "visa" ? "VISA" : "Mastercard"}
                    </span>
                  </div>

                  {/* Número en vivo */}
                  <div className="text-xl font-mono tracking-widest text-center py-2">
                    {cardNumber || "•••• •••• •••• ••••"}
                  </div>

                  {/* Pie de Tarjeta: Titular & Vencimiento */}
                  <div className="flex justify-between items-end">
                    <div className="flex-1 pr-4">
                      <span className="block text-[8px] text-zinc-400 uppercase tracking-widest font-black">Titular de Tarjeta</span>
                      <span className="block text-xs uppercase font-mono font-bold truncate">
                        {cardHolder || "NOMBRE APELLIDO"}
                      </span>
                    </div>
                    <div className="w-16 flex-shrink-0 text-right">
                      <span className="block text-[8px] text-zinc-400 uppercase tracking-widest font-black">Expira</span>
                      <span className="block text-xs font-mono font-bold">
                        {cardExpiry || "MM/YY"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 2. FORMULARIO DE ENTRADA PARA LA TARJETA */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Número de Tarjeta */}
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-zinc-700 uppercase tracking-wider">Número de Tarjeta</label>
                    <input
                      type="text"
                      maxLength={19}
                      placeholder="4000 1234 5678 9010"
                      value={cardNumber}
                      onChange={(e) => handleCardNumberChange(e.target.value)}
                      className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-950 font-medium focus:outline-none focus:border-red-500"
                    />
                  </div>

                  {/* Nombre en Tarjeta */}
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-zinc-700 uppercase tracking-wider">Nombre en la Tarjeta</label>
                    <input
                      type="text"
                      placeholder="JUAN PEREZ"
                      value={cardHolder}
                      onChange={(e) => setCardHolder(e.target.value.toUpperCase())}
                      className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-950 font-medium focus:outline-none focus:border-red-500"
                    />
                  </div>

                  {/* Fecha de Expiración */}
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-zinc-700 uppercase tracking-wider">Vencimiento (MM/YY)</label>
                    <input
                      type="text"
                      maxLength={5}
                      placeholder="08/29"
                      value={cardExpiry}
                      onChange={(e) => handleExpiryChange(e.target.value)}
                      className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-950 font-medium focus:outline-none focus:border-red-500 text-center"
                    />
                  </div>

                  {/* Código CVV */}
                  <div className="space-y-2">
                    <label className="block text-[10px] font-black text-zinc-700 uppercase tracking-wider">CVV (Cod. Seguridad)</label>
                    <input
                      type="password"
                      maxLength={4}
                      placeholder="•••"
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ""))}
                      className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-950 font-medium focus:outline-none focus:border-red-500 text-center"
                    />
                  </div>
                </div>

              </div>
            )}
          </div>

          {/* Confirmar Reserva */}
          <div className="pt-2">
            <button
              onClick={handleConfirmBooking}
              className="w-full group relative py-4 font-bold text-white uppercase tracking-wider rounded-2xl bg-red-600 border-b-[8px] border-red-800 active:border-b-[0px] active:translate-y-[8px] transition-all duration-100 shadow-[0_12px_20px_-8px_rgba(239,68,68,0.6)] focus:outline-none cursor-pointer flex items-center justify-center gap-2 select-none"
            >
              <span className="absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></span>
              <span className="absolute top-2 left-3 w-6 h-3 rounded-full bg-white/40 blur-[2px] pointer-events-none"></span>
              <span className="relative drop-shadow-md">Confirmar Reserva de Habitación</span>
            </button>
          </div>

        </div>

        {/* Lado derecho: Resumen de Reserva (Contenedor Oscuro) */}
        <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-3xl p-6 text-left shadow-xl sticky top-24 space-y-6">
          <h3 className="text-white font-black text-base uppercase tracking-wider mb-4 border-b border-zinc-800 pb-3">
            Resumen de Reserva
          </h3>

          <div className="space-y-4">
            <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-zinc-850">
              <Image src={booking.room.image} alt={booking.room.name} fill className="object-cover" />
            </div>
            
            <div className="space-y-1">
              <h4 className="text-white text-sm font-black uppercase leading-tight">{booking.room.name}</h4>
              <span className="text-red-500 text-xs font-bold block">S/ {booking.room.price.toFixed(2)} / noche</span>
            </div>
          </div>

          {/* Detalles de Estadía */}
          <div className="space-y-3 pt-4 border-t border-zinc-800 text-xs font-semibold text-zinc-300">
            <div className="flex justify-between">
              <span className="text-zinc-500 uppercase font-black">Habitación:</span>
              <span className="text-white font-black">Hab. {booking.selectedRoomNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500 uppercase font-black">Check-In:</span>
              <span className="text-white">{booking.checkIn}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500 uppercase font-black">Check-Out:</span>
              <span className="text-white">{booking.checkOut}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500 uppercase font-black">Huéspedes:</span>
              <span className="text-white">{booking.guests}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-zinc-500 uppercase font-black">Estadía:</span>
              <span className="text-white">{booking.nights} {booking.nights === 1 ? "noche" : "noches"}</span>
            </div>
          </div>

          {/* Facturación */}
          <div className="pt-4 border-t border-zinc-800 space-y-2">
            <div className="flex justify-between text-xs text-zinc-400 font-bold uppercase">
              <span>Subtotal</span>
              <span>S/ {booking.totalCost.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xs text-zinc-400 font-bold uppercase">
              <span>Impuestos (IGV)</span>
              <span>S/ 0.00 (Incluido)</span>
            </div>
            <div className="flex justify-between text-sm text-white font-black uppercase pt-2 border-t border-zinc-850">
              <span>Total a Pagar</span>
              <span className="text-red-500">S/ {booking.totalCost.toFixed(2)}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
