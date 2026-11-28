import Reveal from "@/components/Reveal";
import { contacto } from "@/data/content";

export default function Contacto() {
  return (
    <section className="contacto" id={contacto.id}>
      <div className="wrap">
        <Reveal>
          <span className="eyebrow">{contacto.eyebrow}</span>
          <h2>{contacto.heading}</h2>
          <p className="bajada">{contacto.text}</p>
          <div className="botones">
            {contacto.botones.map((b) => (
              <a
                className="boton"
                key={b.label}
                href={b.href}
                /* los links externos se abren en otra pestaña;
                   el mailto: no, porque abre el cliente de mail */
                target={b.href.startsWith("http") ? "_blank" : undefined}
                rel={b.href.startsWith("http") ? "noopener noreferrer" : undefined}
              >
                {b.label}
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
