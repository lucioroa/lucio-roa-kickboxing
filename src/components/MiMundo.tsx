import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import { miMundo } from "@/data/content";

export default function MiMundo() {
  return (
    <section>
      <div className="wrap">
        <Reveal>
          <SectionTitle heading={miMundo.heading} />
        </Reveal>
        <div className="mundo-grid">
          {miMundo.cards.map((c, i) => (
            <Reveal className="mundo-card" key={c.title} delay={i * 70}>
              <div className="foto">
                <Image
                  src={c.image.src}
                  alt={c.image.alt}
                  width={392}
                  height={520}
                  sizes="(max-width: 600px) 50vw, (max-width: 1180px) 33vw, 196px"
                />
              </div>
              <div className="txt">
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
