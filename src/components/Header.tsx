"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, Fragment } from "react";

export default function Header() {
  const pathname = usePathname();
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);

  if (pathname === "/") return null;

  const isActive = (path: string) => {
    if (path === "/lobby") return pathname === "/lobby";
    return pathname.startsWith(path);
  };

  const linkStyle = (path: string): React.CSSProperties => ({
    color: hoveredLink === path || isActive(path) ? "#c0392b" : "#1a1a1a",
    textDecoration: "none",
    fontSize: "13px",
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "1.5px",
    padding: "6px 0",
    position: "relative",
    transition: "color 0.25s ease",
    cursor: "pointer",
  });

  const underlineStyle = (path: string): React.CSSProperties => ({
    position: "absolute",
    bottom: 0,
    left: "50%",
    width: "100%",
    height: "2px",
    background: "#c0392b",
    borderRadius: "2px",
    transform: hoveredLink === path || isActive(path)
      ? "translateX(-50%) scaleX(1)"
      : "translateX(-50%) scaleX(0)",
    transformOrigin: "center",
    transition: "transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)",
  });

  const navLinksLeft = [
    { path: "/lobby", label: "Inicio" },
    { path: "/nosotros", label: "Nosotros" },
    { path: "/delivery", label: "Delivery" },
  ];

  const navLinksRight = [
    { path: "/hotel", label: "Hotel" },
    { path: "/reservas", label: "Reservas" },
    { path: "/promociones", label: "Promos" },
  ];

  const Separator = () => (
    <span style={{
      width: "1px",
      height: "14px",
      background: "rgba(0, 0, 0, 0.15)",
      margin: "0 20px"
    }} />
  );

  return (
    <div style={{
      position: "sticky",
      top: 0,
      zIndex: 100,
      display: "flex",
      justifyContent: "center",
      padding: "16px 32px 0 32px",
      pointerEvents: "none",
      animation: "headerSlideDown 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards",
    }}>
      <header style={{
        pointerEvents: "all",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%",
        maxWidth: "1150px",
        padding: "14px 48px",
        background: "#ffffff",
        border: "1px solid rgba(0, 0, 0, 0.12)",
        borderRadius: "999px",
        boxShadow: "0 4px 24px rgba(0, 0, 0, 0.06)",
      }}>
        {/* Nav izquierda */}
        <nav style={{ display: "flex", alignItems: "center", flex: 1, justifyContent: "flex-end" }}>
          {navLinksLeft.map((link, idx) => (
            <Fragment key={link.path}>
              <Link
                href={link.path}
                style={linkStyle(link.path)}
                onMouseEnter={() => setHoveredLink(link.path)}
                onMouseLeave={() => setHoveredLink(null)}
              >
                {link.label}
                <span style={underlineStyle(link.path)} />
              </Link>
              {idx < navLinksLeft.length - 1 && <Separator />}
            </Fragment>
          ))}
        </nav>

        {/* Logo */}
        <Link href="/lobby" style={{ flexShrink: 0, margin: "0 48px", display: "flex", alignItems: "center" }}>
          <Image
            src="/assets/images/logotipo_rojo.png"
            alt="Khon Wa"
            width={140}
            height={48}
            priority
            style={{ objectFit: "contain", marginTop: "-2px" }}
          />
        </Link>

        {/* Nav derecha */}
        <nav style={{ display: "flex", alignItems: "center", flex: 1, justifyContent: "flex-start" }}>
          {navLinksRight.map((link, idx) => (
            <Fragment key={link.path}>
              <Link
                href={link.path}
                style={linkStyle(link.path)}
                onMouseEnter={() => setHoveredLink(link.path)}
                onMouseLeave={() => setHoveredLink(null)}
              >
                {link.label}
                <span style={underlineStyle(link.path)} />
              </Link>
              {idx < navLinksRight.length - 1 && <Separator />}
            </Fragment>
          ))}
        </nav>
      </header>

      <style jsx global>{`
        @keyframes headerSlideDown {
          0% {
            opacity: 0;
            transform: translateY(-60px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
