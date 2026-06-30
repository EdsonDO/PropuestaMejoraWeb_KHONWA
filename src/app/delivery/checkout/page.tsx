"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import LoadingScreen from "@/components/LoadingScreen";
import { MenuItem } from "../menuData";

export default function DeliveryCheckoutPage() {
  const router = useRouter();
  const [cart, setCart] = useState<{ item: MenuItem; quantity: number }[]>([]);
  const [processing, setProcessing] = useState(false);

  // Form states
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("efectivo");

  useEffect(() => {
    const savedCart = localStorage.getItem("delivery_cart");
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const subtotal = cart.reduce((sum, ci) => sum + ci.item.price * ci.quantity, 0);
  const deliveryFee = subtotal > 0 ? 5.00 : 0;
  const total = subtotal + deliveryFee;

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0 || !name || !phone || !address) return;
    
    setProcessing(true);
  };

  const handleFinishLoading = () => {
    localStorage.removeItem("delivery_cart");
    router.push("/delivery/confirmacion");
  };

  if (processing) {
    return <LoadingScreen duration={4000} onFinish={handleFinishLoading} />;
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 md:py-24">
      
      {/* Botón de retroceso */}
      <div className="text-left mb-8">
        <Link href="/delivery" className="inline-flex items-center gap-2 text-zinc-400 hover:text-white font-bold uppercase tracking-wider text-xs transition">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          Volver a la Carta
        </Link>
      </div>

      {/* Grid de dos columnas para el checkout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Lado izquierdo: Formulario de Envío (Contenedor Blanco) */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-xl border border-zinc-100 text-left">
          <h2 className="text-2xl font-black text-zinc-900 uppercase tracking-tight mb-6 pb-3 border-b border-zinc-100">
            Detalles de Entrega
          </h2>

          <form onSubmit={handleConfirmOrder} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Nombre */}
              <div className="space-y-2">
                <label className="block text-xs font-black text-zinc-700 uppercase tracking-wider">Nombre Completo</label>
                <input
                  type="text"
                  required
                  placeholder="Ej. Juan Pérez"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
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

            {/* Dirección */}
            <div className="space-y-2">
              <label className="block text-xs font-black text-zinc-700 uppercase tracking-wider">Dirección de Envío</label>
              <input
                type="text"
                required
                placeholder="Calle, Avenida, Número de departamento o referencia"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-950 font-medium placeholder-zinc-400 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all"
              />
            </div>

            {/* Método de Pago */}
            <div className="space-y-3">
              <label className="block text-xs font-black text-zinc-700 uppercase tracking-wider">Método de Pago</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className={`flex items-center gap-3 p-4 border rounded-xl cursor-pointer transition ${
                  paymentMethod === "efectivo" ? "border-red-500 bg-red-50/50 text-red-700" : "border-zinc-200 bg-zinc-50 text-zinc-600"
                }`}>
                  <input
                    type="radio"
                    name="payment"
                    value="efectivo"
                    checked={paymentMethod === "efectivo"}
                    onChange={() => setPaymentMethod("efectivo")}
                    className="accent-red-600 w-4 h-4"
                  />
                  <div>
                    <span className="font-bold text-sm block">Efectivo contra entrega</span>
                    <span className="text-xs text-zinc-500 font-medium">Paga en efectivo al recibir tu pedido</span>
                  </div>
                </label>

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
                    <span className="font-bold text-sm block">Tarjeta / POS</span>
                    <span className="text-xs text-zinc-500 font-medium">Tarjeta de crédito/débito en la entrega</span>
                  </div>
                </label>
              </div>
            </div>

            {/* Botón de envío */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={cart.length === 0}
                className="w-full group relative py-4 font-bold text-white uppercase tracking-wider rounded-2xl bg-red-500 border-b-[8px] border-red-700 active:border-b-[0px] active:translate-y-[8px] transition-all duration-100 shadow-[0_12px_20px_-8px_rgba(239,68,68,0.6)] focus:outline-none cursor-pointer flex items-center justify-center gap-2 select-none disabled:bg-zinc-300 disabled:border-zinc-400 disabled:text-zinc-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {cart.length > 0 && (
                  <>
                    <span className="absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></span>
                    <span className="absolute top-2 left-3 w-6 h-3 rounded-full bg-white/40 blur-[2px] pointer-events-none"></span>
                  </>
                )}
                <span className="relative drop-shadow-md">Confirmar y Enviar Pedido</span>
              </button>
            </div>
          </form>
        </div>

        {/* Lado derecho: Resumen de Pedido (Contenedor Oscuro) */}
        <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-3xl p-6 text-left shadow-xl sticky top-24">
          <h3 className="text-white font-black text-base uppercase tracking-wider mb-4 border-b border-zinc-800 pb-3">
            Resumen de tu pedido
          </h3>

          {cart.length === 0 ? (
            <p className="text-zinc-500 text-sm font-semibold">Tu carrito está vacío. Agrega platos en la carta para comprar.</p>
          ) : (
            <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1">
              {cart.map((ci) => (
                <div key={ci.item.id} className="flex gap-3 items-center justify-between border-b border-zinc-850 pb-3">
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-zinc-850 flex-shrink-0">
                    <Image src={ci.item.image} alt={ci.item.name} fill className="object-cover" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h4 className="text-white text-xs font-black uppercase truncate">{ci.item.name}</h4>
                    <span className="text-zinc-400 text-xs font-semibold">Cantidad: {ci.quantity}</span>
                  </div>

                  <span className="text-red-500 text-xs font-bold flex-shrink-0">S/ {(ci.item.price * ci.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
          )}

          {/* Panel de Montos */}
          <div className="mt-6 pt-4 border-t border-zinc-800 space-y-2">
            <div className="flex justify-between text-xs text-zinc-400 font-bold uppercase">
              <span>Subtotal</span>
              <span>S/ {subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xs text-zinc-400 font-bold uppercase">
              <span>Envío</span>
              <span>S/ {deliveryFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-white font-black uppercase pt-2 border-t border-zinc-850">
              <span>Total a Pagar</span>
              <span className="text-red-500">S/ {total.toFixed(2)}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
