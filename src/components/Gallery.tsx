import Image from "next/image";
import Reveal from "@/components/Reveal";
import { gallery } from "@/data/content";

export default function Gallery() {
  return (
    <section className="gallery">
      <div className="wrap gutter">
        <Reveal className="section-head">
          <span className="eyebrow">{gallery.eyebrow}</span>
          <h2>{gallery.heading}</h2>
        </Reveal>
      </div>
      <div className="gallery-grid">
        {gallery.images.map((img, i) => (
          /* cada foto entra 70ms después de la anterior: el ojo lee
             la grilla como una ola y no como un bloque que aparece */
          <Reveal className="shot" key={img.src} delay={i * 70}>
            <Image
              src={img.src}
              alt={img.alt}
              width={600}
              height={900}
              sizes="(max-width: 560px) 50vw, (max-width: 1100px) 33vw, 17vw"
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
