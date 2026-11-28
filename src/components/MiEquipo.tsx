import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import { miEquipo } from "@/data/content";

export default function MiEquipo() {
  return (
    <section>
      <div className="wrap">
        <Reveal>
          <SectionTitle eyebrow={miEquipo.eyebrow} heading={miEquipo.heading} />
        </Reveal>
        <div className="equipo-grid">
          {miEquipo.items.map((item, i) => (
            <Reveal className="equipo-item" key={item.title} delay={i * 80}>
              <div className="equipo-foto">
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  width={612}
                  height={680}
                  sizes="(max-width: 900px) 90vw, 306px"
                />
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
