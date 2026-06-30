import Link from "next/link";

export default function DeliveryCarritoPage() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', gap: '20px' }}>
      <h1>Este es el Carrito</h1>
      <nav style={{ display: 'flex', gap: '15px' }}>
        <Link href="/delivery" style={{ color: 'blue', textDecoration: 'underline' }}>Atrás (Menú)</Link>
        <Link href="/delivery/checkout" style={{ color: 'blue', textDecoration: 'underline' }}>Ir a Checkout (Pagar)</Link>
      </nav>
    </div>
  );
}
