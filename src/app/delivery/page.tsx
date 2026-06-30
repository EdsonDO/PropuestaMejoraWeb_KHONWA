"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { MenuItem, menuItems, menuCategories } from "./menuData";

export default function DeliveryMenuPage() {
  const router = useRouter();
  const [cart, setCart] = useState<{ item: MenuItem; quantity: number }[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("aeropuertos");
  const [isDragging, setIsDragging] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  
  // Custom Drag and Drop states
  const [activeDrag, setActiveDrag] = useState<{
    itemId: string;
    startX: number;
    startY: number;
    curX: number;
    curY: number;
    rect: DOMRect;
    item: MenuItem;
  } | null>(null);
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [successfulDropId, setSuccessfulDropId] = useState<string | null>(null);
  const [isSnapping, setIsSnapping] = useState(false);

  // States para el slider dinámico de categorías
  const [sliderStyle, setSliderStyle] = useState({ left: 0, width: 0 });

  const categoryRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const tabRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});
  const cartRef = useRef<HTMLDivElement | null>(null);
  const isScrollingRef = useRef(false);

  // Cargar carrito inicial de localStorage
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

  // Guardar carrito en localStorage
  useEffect(() => {
    localStorage.setItem("delivery_cart", JSON.stringify(cart));
  }, [cart]);

  // Actualizar el slider rojo de categorías dinámicamente con soporte de re-renderizado
  useEffect(() => {
    const updateSlider = () => {
      const activeTab = tabRefs.current[activeCategory];
      if (activeTab) {
        setSliderStyle({
          left: activeTab.offsetLeft,
          width: activeTab.offsetWidth,
        });
      }
    };

    updateSlider();
    // Timeout para asegurar sincronía después de que las fuentes y layouts de Next se carguen
    const timer = setTimeout(updateSlider, 100);
    return () => clearTimeout(timer);
  }, [activeCategory, searchQuery]);

  // Detectar scroll para mover la píldora roja dinámicamente
  useEffect(() => {
    const handleScroll = () => {
      if (isScrollingRef.current) return;
      const scrollPosition = window.scrollY + 250; // Offset de detección
      
      for (const cat of menuCategories) {
        const ref = categoryRefs.current[cat.id];
        if (ref) {
          const top = ref.offsetTop;
          const height = ref.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveCategory(cat.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Custom Mouse Drag-and-Drop listeners
  useEffect(() => {
    if (!activeDrag || isSnapping) return;

    const handleMouseMove = (e: MouseEvent) => {
      setActiveDrag((prev) => {
        if (!prev) return null;

        // Verificar si el cursor está sobre el carrito de compras
        if (cartRef.current) {
          const cartRect = cartRef.current.getBoundingClientRect();
          const over =
            e.clientX >= cartRect.left &&
            e.clientX <= cartRect.right &&
            e.clientY >= cartRect.top &&
            e.clientY <= cartRect.bottom;
          setIsDragOver(over);
        }

        return {
          ...prev,
          curX: e.clientX,
          curY: e.clientY
        };
      });
    };

    const handleMouseUp = (e: MouseEvent) => {
      if (!activeDrag) return;

      // Verificar si cayó en el carrito
      let droppedInCart = false;
      if (cartRef.current) {
        const cartRect = cartRef.current.getBoundingClientRect();
        droppedInCart =
          e.clientX >= cartRect.left &&
          e.clientX <= cartRect.right &&
          e.clientY >= cartRect.top &&
          e.clientY <= cartRect.bottom;
      }

      if (droppedInCart) {
        const itemId = activeDrag.itemId;
        handleAddToCart(itemId);
        setIsDragging(false);
        setIsDragOver(false);
        
        // Activar la regeneración visual solo en caso de éxito
        setSuccessfulDropId(itemId);
        setActiveDrag(null);

        // Desvanecer el estado de arrastre tras finalizar la animación de regeneración
        setTimeout(() => {
          setDraggedId(null);
          setSuccessfulDropId(null);
        }, 400);
      } else {
        // Animación de regreso (Snap back) - NO se regenera, solo vuela a su lugar original
        setIsSnapping(true);
        setActiveDrag((prev) => {
          if (!prev) return null;
          return {
            ...prev,
            curX: prev.startX,
            curY: prev.startY
          };
        });

        // Limpiar estados después de que finalice el vuelo de regreso
        setTimeout(() => {
          setIsDragging(false);
          setIsDragOver(false);
          setDraggedId(null);
          setActiveDrag(null);
          setIsSnapping(false);
        }, 300);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [activeDrag, isSnapping]);

  // Iniciar Drag Personalizado
  const handleStartDrag = (e: React.MouseEvent, item: MenuItem) => {
    // Solo click izquierdo
    if (e.button !== 0) return;
    
    // Prevenir comportamiento nativo (arrastre fantasma HTML5 y selección)
    e.preventDefault();

    const rect = e.currentTarget.getBoundingClientRect();
    
    setActiveDrag({
      itemId: item.id,
      startX: e.clientX,
      startY: e.clientY,
      curX: e.clientX,
      curY: e.clientY,
      rect,
      item
    });
    setIsDragging(true);
    setDraggedId(item.id);
  };

  // Manejo de añadir item al carrito
  const handleAddToCart = (id: string) => {
    const item = menuItems.find((p) => p.id === id);
    if (!item) return;

    setCart((prevCart) => {
      const existing = prevCart.find((ci) => ci.item.id === id);
      if (existing) {
        return prevCart.map((ci) =>
          ci.item.id === id ? { ...ci, quantity: ci.quantity + 1 } : ci
        );
      }
      return [...prevCart, { item, quantity: 1 }];
    });
  };

  // Modificar cantidad
  const handleUpdateQuantity = (id: string, amount: number) => {
    setCart((prevCart) =>
      prevCart
        .map((ci) => {
          if (ci.item.id === id) {
            const nextQty = ci.quantity + amount;
            return { ...ci, quantity: nextQty };
          }
          return ci;
        })
        .filter((ci) => ci.quantity > 0)
    );
  };

  // Limpiar un plato
  const handleRemoveFromCart = (id: string) => {
    setCart((prevCart) => prevCart.filter((ci) => ci.item.id !== id));
  };

  // Calculos de totales
  const subtotal = cart.reduce((sum, ci) => sum + ci.item.price * ci.quantity, 0);
  const deliveryFee = subtotal > 0 ? 5.00 : 0;
  const total = subtotal + deliveryFee;

  // Filtrado de platos
  const filteredItems = menuItems.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Navegación con scroll a categoría
  const scrollToCategory = (categoryId: string) => {
    setActiveCategory(categoryId);
    isScrollingRef.current = true;
    const target = categoryRefs.current[categoryId];
    if (target) {
      const offset = 220; // Detección y detención anticipada para que se vea el título perfecto
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = target.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });

      // Reiniciar flag al acabar el smooth scroll
      setTimeout(() => {
        isScrollingRef.current = false;
      }, 800);
    }
  };

  // Proceder a checkout
  const handleCheckout = () => {
    if (cart.length === 0) return;
    router.push("/delivery/checkout");
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 md:py-20 select-none">
      
      {/* Estructura Principal en 2 columnas */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        
        {/* Columna Izquierda (75%): Buscador, Categorías y Platos */}
        <div className="lg:col-span-3 space-y-8">
          
          {/* Barra de Búsqueda */}
          <div className="relative w-full">
            <span className="absolute inset-y-0 left-4 flex items-center text-zinc-400">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </span>
            <input
              type="text"
              placeholder="¿Qué platillo te provoca hoy? Busca aquí..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-6 py-4 bg-zinc-900/60 border border-zinc-800 text-white rounded-2xl placeholder-zinc-500 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition-all font-semibold"
            />
          </div>

          {/* Selector de Categorías - Slider Redondo de Píldora */}
          <div className="sticky top-20 z-40 bg-transparent py-4 w-full overflow-x-auto scrollbar-none flex justify-start select-none">
            <div className="relative flex items-center bg-zinc-900/90 backdrop-blur-md border border-zinc-800/80 rounded-full p-1.5 w-max flex-nowrap">
              {/* Píldora Roja Deslizante */}
              <div
                className="absolute bg-red-600 rounded-full h-[calc(100%-12px)] transition-all duration-300 ease-out shadow-md shadow-red-600/30"
                style={{
                  left: `${sliderStyle.left}px`,
                  width: `${sliderStyle.width}px`,
                  top: "6px",
                }}
              />
              {/* Botones de Categoría */}
              {menuCategories.map((cat) => (
                <button
                  key={cat.id}
                  ref={(el) => { tabRefs.current[cat.id] = el; }}
                  onClick={() => scrollToCategory(cat.id)}
                  className={`relative z-10 px-6 py-2 rounded-full font-bold uppercase tracking-wider text-xs whitespace-nowrap transition duration-200 cursor-pointer select-none ${
                    activeCategory === cat.id ? "text-white font-black" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Lista de Platos por Categorías */}
          <div className="space-y-12">
            {menuCategories.map((cat) => {
              const itemsInCategory = filteredItems.filter((item) => item.category === cat.id);
              if (itemsInCategory.length === 0) return null;

              return (
                <div
                  key={cat.id}
                  ref={(el) => { categoryRefs.current[cat.id] = el; }}
                  className="space-y-6 text-left pt-6"
                >
                  {/* Título de Categoría Estilo Elegante */}
                  <div className="flex items-center">
                    <div className="w-2.5 h-6 bg-red-600 rounded-full mr-3"></div>
                    <h2 className="text-xl font-black text-white uppercase tracking-wider">{cat.label}</h2>
                    <div className="flex-grow border-t border-zinc-900 ml-4"></div>
                  </div>

                  {/* Grid de Platos */}
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {itemsInCategory.map((item) => {
                      const isBeingDragged = draggedId === item.id;
                      const isRegenerated = successfulDropId === item.id;

                      return (
                        <div
                          key={item.id}
                          className="relative min-h-[360px] select-none"
                        >
                          {/* 1. BORDE PUNTEADO DE FONDO (Se muestra solo durante el arrastre activo y antes de soltarse) */}
                          {isBeingDragged && !isRegenerated && (
                            <div className="absolute inset-0 bg-transparent rounded-3xl border-2 border-dashed border-zinc-800/40 flex items-center justify-center p-4 z-0">
                              <span className="text-zinc-700 font-bold uppercase tracking-wider text-[10px]">
                                Llevando...
                              </span>
                            </div>
                          )}

                          {/* 2. TARJETA EN LA GRILLA (Maneja el desgarro, snapback inmediato o regeneración exitosa) */}
                          <div
                            onMouseDown={(e) => handleStartDrag(e, item)}
                            className={`absolute inset-0 bg-white rounded-3xl p-4 border border-zinc-100 flex flex-col justify-between h-full shadow-sm hover:shadow-xl transition-all duration-300 group cursor-grab active:cursor-grabbing overflow-hidden ${
                              isBeingDragged 
                                ? isRegenerated
                                  ? "opacity-100 scale-100 z-10 animate-scaleUp" // Regenerar con animación pop si cayó en el carrito
                                  : "opacity-0 scale-50 z-0 pointer-events-none" // Oculto/vacío en la grilla mientras lo arrastras
                                : "opacity-100 scale-100 z-10" // Retorno inmediato (snap back) sin regeneración elástica
                            }`}
                          >
                            {/* Imagen */}
                            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-50 mb-4">
                              <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-105 pointer-events-none"
                              />
                            </div>

                            {/* Detalles */}
                            <div className="flex-1 flex flex-col justify-between">
                              <div>
                                <h3 className="font-black text-zinc-900 text-base uppercase mb-1 tracking-tight text-left leading-tight group-hover:text-red-600 transition-colors">
                                  {item.name}
                                </h3>
                                <p className="text-zinc-500 text-xs font-semibold leading-relaxed text-left mb-4 line-clamp-3">
                                  {item.desc}
                                </p>
                              </div>

                              <div className="flex justify-between items-center pt-2 border-t border-zinc-50">
                                <span className="font-black text-red-600 text-lg">
                                  S/ {item.price.toFixed(2)}
                                </span>
                                <button
                                  onMouseDown={(e) => e.stopPropagation()} // Prevenir drag al hacer click directo
                                  onClick={() => handleAddToCart(item.id)}
                                  className="w-24 h-10 bg-red-600 hover:bg-red-500 active:bg-red-700 text-white rounded-xl flex items-center justify-center cursor-pointer transition shadow-md shadow-red-500/20 active:translate-y-[2px]"
                                >
                                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="12" y1="5" x2="12" y2="19"></line>
                                    <line x1="5" y1="12" x2="19" y2="12"></line>
                                  </svg>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {filteredItems.length === 0 && (
              <div className="text-center py-20 bg-zinc-900/20 rounded-3xl border border-zinc-900">
                <p className="text-zinc-400 font-semibold">No encontramos platos que coincidan con tu búsqueda.</p>
              </div>
            )}
          </div>
        </div>

        {/* Columna Derecha (25%): Carrito y Dropzone */}
        <div ref={cartRef} className="lg:col-span-1 lg:sticky lg:top-28 w-full">
          
          {isDragging ? (
            /* ZONA DE DROP ACTIVADA AL ARRASTRAR */
            <div
              className={`border-4 border-dashed rounded-3xl min-h-[460px] flex flex-col items-center justify-center p-6 text-center transition-all duration-300 select-none ${
                isDragOver
                  ? "border-red-500 bg-red-950/20 scale-[1.03]"
                  : "border-zinc-800 bg-zinc-900/40 animate-pulse"
              }`}
            >
              {/* Ícono 3D al estilo del Botón Power Smash (Inerte / No clickeable) */}
              <div className="mb-6 relative flex items-center justify-center select-none pointer-events-none">
                <div className="w-24 h-24 rounded-2xl bg-red-500 border-b-[8px] border-red-700 flex items-center justify-center shadow-[0_12px_20px_-5px_rgba(239,68,68,0.6)]">
                  <span className="absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></span>
                  <span className="absolute top-2 left-3 w-6 h-3 rounded-full bg-white/40 blur-[2px] pointer-events-none"></span>
                  
                  {/* Ícono de Carrito */}
                  <svg className="w-10 h-10 text-white drop-shadow-md" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"></path>
                  </svg>
                </div>
              </div>

              <h3 className="text-white font-black text-lg uppercase tracking-wider mb-2 select-none pointer-events-none">
                {isDragOver ? "¡SUÉLTALO AQUÍ!" : "SUELTA EL PLATO AQUÍ"}
              </h3>
              <p className="text-zinc-400 text-xs font-semibold leading-relaxed max-w-[200px] select-none pointer-events-none">
                Suelta la tarjeta dentro de este recuadro para añadirlo de inmediato al carrito.
              </p>
            </div>
          ) : (
            /* CARRITO / RESUMEN DE COMPRA ESTÁNDAR */
            <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-3xl p-6 flex flex-col justify-between min-h-[460px] shadow-xl text-left">
              <div>
                <h3 className="text-white font-black text-base uppercase tracking-wider mb-4 border-b border-zinc-800 pb-3">
                  Resumen de compra
                </h3>

                {cart.length === 0 ? (
                  <div className="py-16 flex flex-col items-center justify-center text-center space-y-4">
                    <svg className="w-12 h-12 text-zinc-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path>
                    </svg>
                    <div>
                      <p className="text-zinc-400 text-sm font-bold uppercase tracking-wider">Tu carrito está vacío</p>
                      <p className="text-zinc-500 text-xs mt-1">Arrastra tus platillos favoritos aquí para agregarlos al instante.</p>
                    </div>
                  </div>
                ) : (
                  /* LISTA DE PLATOS AGREGADOS */
                  <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
                    {cart.map((ci) => (
                      <div key={ci.item.id} className="flex gap-3 items-center justify-between border-b border-zinc-850 pb-3">
                        <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-zinc-850 flex-shrink-0">
                          <Image src={ci.item.image} alt={ci.item.name} fill className="object-cover" />
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <h4 className="text-white text-xs font-black uppercase truncate">{ci.item.name}</h4>
                          <span className="text-red-500 text-xs font-bold">S/ {(ci.item.price * ci.quantity).toFixed(2)}</span>
                        </div>

                        {/* Controles de cantidad */}
                        <div className="flex items-center bg-zinc-850 rounded-lg p-1 gap-1 flex-shrink-0">
                          <button
                            onClick={() => handleUpdateQuantity(ci.item.id, -1)}
                            className="w-5 h-5 flex items-center justify-center text-zinc-400 hover:text-white transition rounded cursor-pointer"
                          >
                            -
                          </button>
                          <span className="text-white text-xs font-black px-1">{ci.quantity}</span>
                          <button
                            onClick={() => handleUpdateQuantity(ci.item.id, 1)}
                            className="w-5 h-5 flex items-center justify-center text-zinc-400 hover:text-white transition rounded cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Totales y checkout */}
              <div className="mt-6 pt-4 border-t border-zinc-800 space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-zinc-400 font-bold uppercase">
                    <span>Subtotal</span>
                    <span>S/ {subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-xs text-zinc-400 font-bold uppercase">
                    <span>Envío</span>
                    <span>S/ {deliveryFee.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm text-white font-black uppercase pt-2 border-t border-zinc-850">
                    <span>Total</span>
                    <span className="text-red-500">S/ {total.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  onClick={handleCheckout}
                  disabled={cart.length === 0}
                  className={`w-full group relative py-4 font-bold text-white uppercase tracking-wider rounded-2xl border-b-[8px] transition-all duration-100 flex items-center justify-center gap-2 select-none ${
                    cart.length > 0
                      ? "bg-red-600 border-red-800 active:border-b-[0px] active:translate-y-[8px] shadow-[0_12px_20px_-8px_rgba(239,68,68,0.6)] cursor-pointer"
                      : "bg-zinc-800 border-zinc-900 text-zinc-500 cursor-not-allowed opacity-50"
                  }`}
                >
                  {cart.length > 0 && (
                    <>
                      <span className="absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></span>
                      <span className="absolute top-2 left-3 w-6 h-3 rounded-full bg-white/40 blur-[2px] pointer-events-none"></span>
                    </>
                  )}
                  <span className="relative drop-shadow-md">Proceder al Pago</span>
                </button>
              </div>
            </div>
          )}

        </div>

      </div>

      {/* CLONE DE LA TARJETA QUE VUELA Y SE ARRASTRA CON 100% OPACIDAD */}
      {activeDrag && (
        <div
          style={{
            position: "fixed",
            top: activeDrag.rect.top,
            left: activeDrag.rect.left,
            width: activeDrag.rect.width,
            height: activeDrag.rect.height,
            transform: `translate(${activeDrag.curX - activeDrag.startX}px, ${activeDrag.curY - activeDrag.startY}px) scale(1.02) rotate(2deg)`,
            transition: isSnapping ? "transform 0.3s cubic-bezier(0.25, 1, 0.5, 1)" : "none",
            zIndex: 9999,
            pointerEvents: "none",
            boxShadow: "0 25px 50px -12px rgba(0,0,0,0.35)",
            opacity: 1, // Totalmente visible y opaco
          }}
          className="bg-white rounded-3xl p-4 border border-zinc-100 flex flex-col justify-between select-none text-left"
        >
          {/* Imagen */}
          <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-zinc-50 mb-4">
            <img
              src={activeDrag.item.image}
              alt={activeDrag.item.name}
              className="object-cover w-full h-full"
            />
          </div>
          {/* Detalles */}
          <div className="flex-1 flex flex-col justify-between">
            <div>
              <h3 className="font-black text-zinc-900 text-base uppercase mb-1 tracking-tight">
                {activeDrag.item.name}
              </h3>
              <p className="text-zinc-500 text-xs font-semibold leading-relaxed mb-4 line-clamp-3">
                {activeDrag.item.desc}
              </p>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-zinc-50">
              <span className="font-black text-red-600 text-lg">
                S/ {activeDrag.item.price.toFixed(2)}
              </span>
              <div className="w-24 h-10 bg-red-600 text-white rounded-xl flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes scaleUp {
          0% {
            transform: scale(0.3);
            opacity: 0;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
        .animate-scaleUp {
          animation: scaleUp 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
      `}</style>

    </div>
  );
}
