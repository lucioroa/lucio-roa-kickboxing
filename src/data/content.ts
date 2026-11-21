/**
 * ---------------------------------------------------------------
 * content.ts  —  TODO el contenido del sitio en un solo lugar
 * ---------------------------------------------------------------
 * Si queres cambiar un texto, una foto o un dato, se cambia ACA.
 * No hace falta tocar ningun componente.
 *
 * Las fotos viven en la carpeta /public, por eso se escriben
 * empezando con "/" (por ejemplo "/hero.jpg").
 * ---------------------------------------------------------------
 */

export const site = {
  name: "Lucio Roa",
  title: "Lucio Roa — Kickboxing & K1",
  description:
    "Lucio Roa, 18 años, peleador activo de Kickboxing y K1 en Paternal, Buenos Aires. Entrenamiento personalizado: tecnica, nutricion y acompanamiento.",
  location: "Paternal, Buenos Aires, Argentina",
  year: 2026,
} as const;

export const topbar = {
  name: "LUCIO ROA",
  cta: { label: "Sumate", href: "#contacto" },
} as const;

export const hero = {
  eyebrow: "Kickboxing · K1 · Paternal, Bs. As.",
  titleLine1: "LUCIO",
  titleLine2: "ROA",
  tagline:
    "18 años. Peleador activo de Kickboxing y K1. Ahora abro un cupo limitado de entrenamiento personalizado para quien quiere progresar en serio — en el ring o fuera de él.",
  image: { src: "/hero.jpg", alt: "Lucio Roa en el gimnasio, con guantes puestos" },
  ctas: [
    { label: "Quiero entrenar con Lucio", href: "#contacto", variant: "primary" },
    { label: "Ver el gimnasio", href: "#gym", variant: "ghost" },
  ],
} as const;

export const stats = [
  { num: "18", label: "Años" },
  { num: "K1 / KB", label: "Disciplinas" },
  { num: "Paternal", label: "Base de entrenamiento, CABA" },
] as const;

export const about = {
  eyebrow: "Quién te entrena",
  heading: "Un peleador activo, no un instructor de manual.",
  pull: "“Lo que te enseño es lo que yo mismo entreno todos los días.”",
  image: { src: "/about.jpg", alt: "Lucio Roa de pie junto a las bolsas de boxeo" },
  paragraphs: [
    "Me llamo Lucio Roa, tengo 18 años y compito activamente en Kickboxing y K1. Entreno en Paternal, Buenos Aires, donde construí mi base a fuerza de rutina: bolsa, pads, sparring y muchas horas de gimnasio.",
    "Ahora abro un cupo limitado de alumnos para entrenamiento personalizado — para quien quiere pelear, o para quien quiere entrenar con la exigencia y la estructura de alguien que compite de verdad.",
  ],
} as const;

export const breakSection = {
  id: "gym",
  image: { src: "/break.jpg", alt: "Lucio Roa concentrado antes de entrenar" },
  // La palabra del medio se pinta en rojo.
  before: "Disciplina.",
  highlight: "Constancia.",
  after: "Resultados.",
} as const;

export const services = {
  eyebrow: "El plan",
  heading: "Entrenamiento personalizado, todo en uno",
  cards: [
    {
      icon: "glove",
      title: "Entrenamiento",
      text: "Técnica de Kickboxing y K1, trabajo de pads, acondicionamiento físico y planificación semanal adaptada a tu nivel y a tu objetivo.",
    },
    {
      icon: "nutrition",
      title: "Nutrición",
      text: "Pautas de alimentación ajustadas a tu rutina de entrenamiento, pensadas para rendir en los trabajos fuertes y recuperar bien.",
    },
    {
      icon: "people",
      title: "Acompañamiento",
      text: "Seguimiento constante, corrección de técnica clase a clase y contacto directo conmigo para resolver dudas entre sesiones.",
    },
  ],
} as const;

export const gallery = {
  eyebrow: "Día a día",
  heading: "Adentro del gimnasio",
  images: [
    { src: "/gallery-1.jpg", alt: "Entrenamiento de Lucio Roa" },
    { src: "/gallery-2.jpg", alt: "Entrenamiento de Lucio Roa" },
    { src: "/gallery-3.jpg", alt: "Entrenamiento de Lucio Roa" },
    { src: "/gallery-4.jpg", alt: "Entrenamiento de Lucio Roa" },
    { src: "/gallery-5.jpg", alt: "Entrenamiento de Lucio Roa" },
    { src: "/gallery-6.jpg", alt: "Entrenamiento de Lucio Roa" },
  ],
} as const;

export const contact = {
  id: "contacto",
  eyebrow: "Cupos limitados",
  heading: "Sumate al entrenamiento",
  text: "Dejá tus datos y te contesto para coordinar una primera charla: nivel actual, objetivos y disponibilidad. Entrenamiento, nutrición y acompañamiento, todo en un mismo plan armado para vos.",
  fields: {
    name: { label: "Nombre" },
    contact: { label: "Email o teléfono" },
    message: {
      label: "Contanos tu objetivo",
      placeholder: "Nivel actual, objetivo, disponibilidad horaria...",
    },
  },
  submit: "Enviar consulta",
  sending: "Enviando...",
  success: "¡Listo! Guardamos tu consulta — Lucio te responde a la brevedad para coordinar.",
  error: "Uy, no se pudo enviar. Probá de nuevo en un rato.",
} as const;

export const footer = {
  left: `© ${site.year} Lucio Roa — Kickboxing & K1`,
  right: site.location,
} as const;
