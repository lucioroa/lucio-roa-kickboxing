import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import { trayectoria } from "@/data/content";

export default function Trayectoria() {
  return (
    <section>
      <div className="wrap">
        <Reveal>
          <SectionTitle
            eyebrow={trayectoria.eyebrow}
            heading={trayectoria.heading}
          />
        </Reveal>

        <div className="camino-grid">
          <div>
            {trayectoria.hitos.map((h, i) => (
              <Reveal className="hito" key={h.year} delay={i * 90}>
                <span className="punto" aria-hidden="true" />
                <span className="anio">{h.year}</span>
                <div className="txt">
                  <h3>{h.title}</h3>
                  <p>{h.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="camino-foto" delay={120}>
            <Image
              src={trayectoria.image.src}
              alt={trayectoria.image.alt}
              width={916}
              height={1070}
              sizes="(max-width: 1180px) 90vw, 458px"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
