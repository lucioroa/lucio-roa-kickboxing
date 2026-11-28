import Image from "next/image";
import Reveal from "@/components/Reveal";
import { argentinos } from "@/data/content";

export default function Argentinos() {
  return (
    <section id={argentinos.id}>
      <div className="wrap">
        <Reveal className="argentinos">
          <div className="grid">
            <div>
              <span className="eyebrow">{argentinos.eyebrow}</span>
              <h2>{argentinos.heading}</h2>
              <p className="texto">{argentinos.text}</p>
              <div className="chips">
                {argentinos.chips.map((c) => (
                  <span className="chip" key={c}>
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <div className="argentinos-foto">
              <Image
                src={argentinos.image.src}
                alt={argentinos.image.alt}
                width={880}
                height={1080}
                sizes="(max-width: 900px) 90vw, 440px"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
