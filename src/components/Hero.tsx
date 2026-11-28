import Image from "next/image";
import { hero } from "@/data/content";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <div>
          <span className="tag">{hero.tag}</span>
          <h1>
            {hero.line1}
            <br />
            <span className="nombre">{hero.line2}</span>.
          </h1>
          <p className="intro">{hero.intro}</p>
          <div className="datos">
            {hero.datos.map((d) => (
              <div key={d.label}>
                <div className="emoji" aria-hidden="true">
                  {d.emoji}
                </div>
                <div className="label">{d.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-foto">
          {/* priority: es lo primero que se ve, conviene que cargue ya */}
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            width={938}
            height={1206}
            priority
            sizes="(max-width: 900px) 90vw, 469px"
          />
        </div>
      </div>
    </section>
  );
}
