import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import { fueraDelGym } from "@/data/content";

export default function FueraDelGym() {
  return (
    <section>
      <div className="wrap">
        <Reveal>
          <SectionTitle
            eyebrow={fueraDelGym.eyebrow}
            heading={fueraDelGym.heading}
          />
          <p className="sobremi-texto" style={{ maxWidth: "52ch" }}>
            {fueraDelGym.text}
          </p>
        </Reveal>

        <div className="mosaico">
          {fueraDelGym.columnas.map((columna, ci) => (
            <div className="columna" key={ci}>
              {columna.map((f, fi) => (
                <Reveal className="item" key={f.src} delay={ci * 60 + fi * 80}>
                  {/* el alto sale de content.ts, para armar el mosaico
                      irregular del diseño sin hardcodear nada aca */}
                  <div className="foto" style={{ height: f.alto }}>
                    <Image
                      src={f.src}
                      alt={f.alt}
                      width={618}
                      height={920}
                      sizes="(max-width: 600px) 92vw, (max-width: 1180px) 46vw, 309px"
                    />
                  </div>
                  <p className="caption">{f.caption}</p>
                </Reveal>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
