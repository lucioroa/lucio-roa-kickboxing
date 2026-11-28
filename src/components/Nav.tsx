"use client";

import { useEffect, useState } from "react";
import { nav } from "@/data/content";

export default function Nav() {
  const [scrolleado, setScrolleado] = useState(false);

  useEffect(() => {
    const alScrollear = () => setScrolleado(window.scrollY > 24);
    alScrollear();
    // passive: true -> no bloqueamos el scroll en celular
    window.addEventListener("scroll", alScrollear, { passive: true });
    return () => window.removeEventListener("scroll", alScrollear);
  }, []);

  return (
    <header className={`nav ${scrolleado ? "is-scrolled" : ""}`}>
      <div className="wrap">
        <a className="marca" href="#top">
          {nav.brand}
        </a>
        <nav className="links">
          {nav.links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
