"use client";

import { useEffect, useState } from "react";
import { topbar } from "@/data/content";

export default function TopBar() {
  const [scrolleado, setScrolleado] = useState(false);

  useEffect(() => {
    const alScrollear = () => setScrolleado(window.scrollY > 40);
    alScrollear(); // por si se entra con la página ya scrolleada
    // passive: true le avisa al navegador que no vamos a bloquear el
    // scroll, asi no se traba en celular
    window.addEventListener("scroll", alScrollear, { passive: true });
    return () => window.removeEventListener("scroll", alScrollear);
  }, []);

  return (
    <div className={`topbar ${scrolleado ? "is-scrolled" : ""}`}>
      <div className="wrap gutter">
        <span className="name">{topbar.name}</span>
        <a className="cta" href={topbar.cta.href}>
          {topbar.cta.label}
        </a>
      </div>
    </div>
  );
}
