import Image from "next/image";
import { gallery } from "@/data/content";

export default function Gallery() {
  return (
    <section className="gallery">
      <div className="wrap gutter">
        <div className="section-head">
          <span className="eyebrow">{gallery.eyebrow}</span>
          <h2>{gallery.heading}</h2>
        </div>
      </div>
      <div className="gallery-grid">
        {gallery.images.map((img) => (
          <div className="shot" key={img.src}>
            <Image
              src={img.src}
              alt={img.alt}
              width={600}
              height={900}
              sizes="(max-width: 860px) 33vw, 17vw"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
