"use client";
import { usePathname } from "next/navigation";
import Image from "next/image";

export default function GlobalBackground() {
  const pathname = usePathname();

  // Excluir explícitamente en la Splash Screen
  if (pathname === "/") return null;

  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      height: "100vh",
      zIndex: -1,
      pointerEvents: "none",
      opacity: 0.25, // 75% de transparencia = 25% de opacidad
    }}>
      <Image
        src="/assets/images/img_background_global.png"
        alt="Fondo Global"
        fill
        style={{ objectFit: "cover", objectPosition: "center" }}
        priority
      />
    </div>
  );
}
