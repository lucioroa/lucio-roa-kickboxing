/* El encabezado que se repite en casi todas las secciones:
   un numerito rojo arriba y el titulo con el guion rojo al lado.
   El guion lo dibuja el CSS con ::before. */

export default function SectionTitle({
  eyebrow,
  heading,
}: {
  eyebrow?: string;
  heading: string;
}) {
  return (
    <div>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <div className="titulo-seccion">
        <h2>{heading}</h2>
      </div>
    </div>
  );
}
