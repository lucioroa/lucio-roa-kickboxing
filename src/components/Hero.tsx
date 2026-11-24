import Image from "next/image";
import { hero } from "@/data/content";

export default function Hero() {
  return (
    <section className="hero">
      {/* priority = esta foto se carga primero porque es lo que
          se ve al entrar (mejora el LCP) */}
      <Image
        className="hero-img"
        src={hero.image.src}
        alt={hero.image.alt}
        fill
        priority
        sizes="100vw"
      />
      <div className="hero-content gutter">
        <div className="wrap">
          <span className="eyebrow">{hero.eyebrow}</span>
          <h1>
            {hero.titleLine1}
            <br />
            {hero.titleLine2}
          </h1>
          <p className="tagline">{hero.tagline}</p>
          <div className="ctas">
            {hero.ctas.map((cta) => (
              <a
                key={cta.href}
                className={cta.variant === "primary" ? "btn-primary" : "btn-ghost"}
                href={cta.href}
              >
                {cta.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
