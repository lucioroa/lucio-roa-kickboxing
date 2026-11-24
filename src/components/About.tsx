import Image from "next/image";
import { about } from "@/data/content";

export default function About() {
  return (
    <section className="about">
      <div className="wrap gutter">
        <figure>
          <Image
            src={about.image.src}
            alt={about.image.alt}
            width={900}
            height={1200}
            sizes="(max-width: 860px) 100vw, 40vw"
          />
        </figure>
        <div>
          <span className="eyebrow">{about.eyebrow}</span>
          <h2 style={{ marginTop: 10 }}>{about.heading}</h2>
          <p className="pull">{about.pull}</p>
          {about.paragraphs.map((text) => (
            <p key={text.slice(0, 24)}>{text}</p>
          ))}
        </div>
      </div>
    </section>
  );
}
