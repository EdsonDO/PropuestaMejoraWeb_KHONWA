"use client";
import { useState, useEffect, useCallback } from "react";
import { loadingPhrases } from "@/utils/loadingPhrases";

interface LoadingScreenProps {
  duration?: number; // duración total en ms
  onFinish: () => void;
}

export default function LoadingScreen({ duration = 3000, onFinish }: LoadingScreenProps) {
  const [currentPhrase, setCurrentPhrase] = useState("");
  const [nextPhrase, setNextPhrase] = useState("");
  const [animState, setAnimState] = useState<"visible" | "exiting" | "entering">("visible");
  const [usedIndexes, setUsedIndexes] = useState<number[]>([]);

  const getRandomPhrase = useCallback(() => {
    let available = loadingPhrases.filter((_, i) => !usedIndexes.includes(i));
    if (available.length === 0) {
      setUsedIndexes([]);
      available = loadingPhrases;
    }
    const idx = Math.floor(Math.random() * available.length);
    const globalIdx = loadingPhrases.indexOf(available[idx]);
    setUsedIndexes((prev) => [...prev, globalIdx]);
    return available[idx];
  }, [usedIndexes]);

  // Inicializar la primera frase
  useEffect(() => {
    setCurrentPhrase(getRandomPhrase());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Ciclo de frases: cada 1.2 segundos cambia
  useEffect(() => {
    const interval = setInterval(() => {
      const next = getRandomPhrase();
      setNextPhrase(next);
      setAnimState("exiting");

      setTimeout(() => {
        setCurrentPhrase(next);
        setAnimState("entering");
      }, 400);

      setTimeout(() => {
        setAnimState("visible");
      }, 800);
    }, 1200);

    return () => clearInterval(interval);
  }, [getRandomPhrase]);

  // Timer de duración total
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onFinish]);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#F7F7F7",
        fontFamily: "'Segoe UI', sans-serif",
      }}
    >
      {/* Video de loading en loop */}
      <video
        autoPlay
        loop
        muted
        playsInline
        style={{
          width: "280px",
          maxWidth: "80vw",
          borderRadius: "16px",
          marginBottom: "32px",
        }}
      >
        <source src="/assets/videos/loadingvideo.mp4" type="video/mp4" />
      </video>

      {/* Contenedor de frases con animación */}
      <div
        style={{
          height: "40px",
          overflow: "hidden",
          position: "relative",
          width: "100%",
          maxWidth: "500px",
          textAlign: "center",
        }}
      >
        <p
          key={currentPhrase}
          style={{
            position: "absolute",
            width: "100%",
            margin: 0,
            fontSize: "16px",
            fontWeight: 500,
            color: "#444",
            transition: "all 0.4s ease",
            transform:
              animState === "exiting"
                ? "translateY(40px)"
                : animState === "entering"
                  ? "translateY(0)"
                  : "translateY(0)",
            opacity: animState === "exiting" ? 0 : 1,
          }}
        >
          {currentPhrase}
        </p>
      </div>

      {/* Tres puntitos animados en ola */}
      <div style={{ display: "flex", gap: "8px", marginTop: "24px" }}>
        <span style={{ animation: "wave 1.4s ease-in-out infinite", animationDelay: "0s" }} className="loading-dot" />
        <span style={{ animation: "wave 1.4s ease-in-out infinite", animationDelay: "0.2s" }} className="loading-dot" />
        <span style={{ animation: "wave 1.4s ease-in-out infinite", animationDelay: "0.4s" }} className="loading-dot" />
      </div>

      <style jsx>{`
        .loading-dot {
          display: inline-block;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background-color: #c0392b;
        }

        @keyframes wave {
          0%, 60%, 100% {
            transform: translateY(0);
            opacity: 0.4;
          }
          30% {
            transform: translateY(-14px);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
