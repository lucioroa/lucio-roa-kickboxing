import Image from "next/image";
import { breakSection } from "@/data/content";

export default function BreakBanner() {
  return (
    <section className="break" id={breakSection.id}>
      <Image
        className="break-img"
        src={breakSection.image.src}
        alt={breakSection.image.alt}
        fill
        sizes="100vw"
      />
      <div className="wrap gutter">
        <h3>
          {breakSection.before} <span>{breakSection.highlight}</span>{" "}
          {breakSection.after}
        </h3>
      </div>
    </section>
  );
}
