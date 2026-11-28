import Image from "next/image";
import Reveal from "@/components/Reveal";
import { about } from "@/data/content";

export default function About() {
  return (
    <section className="about">
      <div className="wrap gutter">
        <Reveal as="figure">
          <Image
            src={about.image.src}
            alt={about.image.alt}
            width={900}
            height={1200}
            sizes="(max-width: 860px) 100vw, 40vw"
          />
        </Reveal>
        <Reveal delay={120}>
          <span className="eyebrow">{about.eyebrow}</span>
          <h2 style={{ marginTop: 10 }}>{about.heading}</h2>
          <p className="pull">{about.pull}</p>
          {about.paragraphs.map((text) => (
            <p key={text.slice(0, 24)}>{text}</p>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
