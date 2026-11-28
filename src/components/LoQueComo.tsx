import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import { loQueComo } from "@/data/content";

export default function LoQueComo() {
  return (
    <section>
      <div className="wrap">
        <div className="comida-grid">
          <Reveal className="comida-foto">
            <Image
              src={loQueComo.image.src}
              alt={loQueComo.image.alt}
              width={952}
              height={1224}
              sizes="(max-width: 1180px) 90vw, 476px"
            />
          </Reveal>

          <Reveal delay={120}>
            <SectionTitle
              eyebrow={loQueComo.eyebrow}
              heading={loQueComo.heading}
            />
            <p className="comida-titulo">{loQueComo.titulo}</p>
            <p className="comida-texto">{loQueComo.text}</p>

            <div className="comida-extras">
              {loQueComo.extras.map((e) => (
                <div key={e.src}>
                  <div className="foto">
                    <Image
                      src={e.src}
                      alt={e.alt}
                      width={648}
                      height={520}
                      sizes="(max-width: 1180px) 45vw, 324px"
                    />
                  </div>
                  <p className="caption">{e.caption}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
