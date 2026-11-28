import ServiceIcon from "@/components/ServiceIcon";
import Reveal from "@/components/Reveal";
import { services } from "@/data/content";

export default function Services() {
  return (
    <section className="services">
      <div className="wrap gutter">
        <Reveal className="section-head">
          <span className="eyebrow">{services.eyebrow}</span>
          <h2>{services.heading}</h2>
        </Reveal>
        <div className="cards">
          {services.cards.map((card) => (
            <div className="card" key={card.title}>
              <ServiceIcon name={card.icon} />
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
