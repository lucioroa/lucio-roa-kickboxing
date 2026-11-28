import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import { sobreMi } from "@/data/content";

export default function SobreMi() {
  return (
    <section id={sobreMi.id}>
      <div className="wrap">
        <Reveal>
          <SectionTitle eyebrow={sobreMi.eyebrow} heading={sobreMi.heading} />
        </Reveal>

        <div className="sobremi-grid">
          <Reveal className="sobremi-foto">
            <Image
              src={sobreMi.image.src}
              alt={sobreMi.image.alt}
              width={794}
              height={1026}
              sizes="(max-width: 1180px) 90vw, 397px"
            />
          </Reveal>

          <Reveal delay={120}>
            <p className="sobremi-quote">{sobreMi.quote}</p>
            <p className="sobremi-texto">{sobreMi.text}</p>
            <div className="sobremi-datos">
              {sobreMi.datos.map((d) => (
                <div className="fila" key={d.k}>
                  <span className="k">{d.k}</span>
                  <span className="v">{d.v}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
