"use client";

/**
 * Reveal — hace que un bloque aparezca con un fade + leve subida
 * cuando entra en pantalla al scrollear.
 *
 * Usa IntersectionObserver, que es la forma nativa del navegador de
 * avisar "este elemento ya se ve". No hay librería de animación.
 *
 * Importante: el contenido SIEMPRE está en el HTML. La animación solo
 * cambia opacidad y posición, así que si falla el JavaScript el texto
 * se ve igual (y Google lo lee igual).
 */

import { useEffect, useRef, useState } from "react";

type Props = {
  children: React.ReactNode;
  /** retardo en ms, para encadenar varios bloques */
  delay?: number;
  /** etiqueta HTML a usar; por defecto un div */
  as?: "div" | "section" | "figure";
  className?: string;
};

export default function Reveal({
  children,
  delay = 0,
  as: Tag = "div",
  className = "",
}: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Si el sistema pide menos movimiento no observamos nada: la regla
    // @media (prefers-reduced-motion) del CSS ya deja el bloque visible,
    // y así evitamos tocar el estado al montar.
    const sinMovimiento = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (sinMovimiento) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect(); // una sola vez: no se repite al volver
          }
        }
      },
      // empieza la animación un poco antes de que llegue al borde
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as React.Ref<never>}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`.trim()}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
