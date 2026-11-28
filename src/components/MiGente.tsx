import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import { miGente } from "@/data/content";

export default function MiGente() {
  return (
    <section id={miGente.id}>
      <div className="wrap">
        <Reveal>
          <SectionTitle eyebrow={miGente.eyebrow} heading={miGente.heading} />
        </Reveal>

        <div className="gente-grid">
          {miGente.personas.map((p, i) => (
            <Reveal key={p.title} delay={i * 100}>
              {/* el giro de cada foto sale de content.ts */}
              <div
                className="gente-card"
                style={{ "--giro": `${p.giro}deg` } as React.CSSProperties}
              >
                <div className="foto">
                  <Image
                    src={p.image.src}
                    alt={p.image.alt}
                    width={790}
                    height={906}
                    sizes="(max-width: 900px) 92vw, 395px"
                  />
                </div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
