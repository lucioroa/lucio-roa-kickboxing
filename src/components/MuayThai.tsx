import Image from "next/image";
import Reveal from "@/components/Reveal";
import { muayThai } from "@/data/content";

export default function MuayThai() {
  return (
    <section id={muayThai.id}>
      <div className="wrap">
        <Reveal className="muaythai">
          <div className="cabecera">
            <div>
              <span className="eyebrow">{muayThai.eyebrow}</span>
              <h2>{muayThai.heading}</h2>
            </div>
            <p className="bajada">{muayThai.text}</p>
          </div>

          <div className="mt-grid">
            {muayThai.fotos.map((f) => (
              <div className="mt-foto" key={f.src}>
                <Image
                  src={f.src}
                  alt={f.alt}
                  width={576}
                  height={800}
                  sizes="(max-width: 900px) 45vw, (max-width: 1180px) 23vw, 288px"
                />
              </div>
            ))}
          </div>

          <div className="mt-valores">
            {muayThai.valores.map((v) => (
              <div className="mt-valor" key={v.n}>
                <span className="n">{v.n}</span>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
