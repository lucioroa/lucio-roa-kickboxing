/**
 * ---------------------------------------------------------------
 * content.ts  —  TODO el contenido del sitio en un solo lugar
 * ---------------------------------------------------------------
 * Si queres cambiar un texto o una foto, se cambia ACA.
 * No hace falta tocar ningun componente.
 *
 * Las fotos viven en /public, por eso empiezan con "/".
 * ---------------------------------------------------------------
 */

export const site = {
  name: "Lucio Roa",
  title: "Lucio Roa — Portfolio",
  description:
    "Portfolio de Lucio Roa. Peleo Muay Thai, soy hincha de Argentinos Juniors desde siempre, y mis cosas favoritas son entrenar, estar con mis amigos, mi gata y comer.",
  handle: "@lucio_roa_",
  year: 2026,
} as const;

export const nav = {
  brand: "Lucio",
  links: [
    { label: "Sobre mí", href: "#sobre-mi" },
    { label: "Muay Thai", href: "#muay-thai" },
    { label: "Argentinos", href: "#argentinos" },
    { label: "Mi gente", href: "#mi-gente" },
    { label: "Contacto", href: "#contacto" },
  ],
} as const;

export const hero = {
  tag: "PORTFOLIO · 2026",
  line1: "HOLA, SOY",
  line2: "Lucio Roa",
  intro:
    "Peleo Muay Thai, soy hincha de Argentinos Juniors desde siempre, y mis cosas favoritas son entrenar, estar con mis amigos, mi gata y comer.",
  image: { src: "/hero.jpg", alt: "Lucio Roa con los guantes puestos" },
  datos: [
    { emoji: "🥊", label: "Muay Thai" },
    { emoji: "🔴⚪", label: "Argentinos" },
    { emoji: "🏆", label: "Campeón" },
  ],
} as const;

export const miMundo = {
  heading: "MI MUNDO",
  cards: [
    {
      title: "ARGENTINOS",
      text: "El Bicho de La Paternal, de toda la vida.",
      image: { src: "/mundo-argentinos.jpg", alt: "La hinchada de Argentinos Juniors" },
    },
    {
      title: "MIS AMIGOS",
      text: "Los de siempre, con los que voy a todos lados.",
      image: { src: "/mundo-amigos.jpg", alt: "Lucio con sus amigos" },
    },
    {
      title: "MI GATA",
      text: "La que me espera cuando vuelvo del gym.",
      image: { src: "/mundo-gata.jpg", alt: "La gata de Lucio durmiendo" },
    },
    {
      title: "ENTRENANDO",
      text: "Pads, bolsa y muchas horas de gimnasio.",
      image: { src: "/mundo-entrenando.jpg", alt: "Lucio entrenando con pads" },
    },
    {
      title: "COMIDA",
      text: "Entrenar da hambre. Después se repone.",
      image: { src: "/mundo-comida.jpg", alt: "Una tabla de sushi" },
    },
    {
      title: "MI PRIMER TROFEO",
      text: "El premio a todo el esfuerzo.",
      image: { src: "/mundo-trofeo.jpg", alt: "El primer trofeo de Lucio" },
    },
  ],
} as const;

export const sobreMi = {
  id: "sobre-mi",
  eyebrow: "01 — QUIÉN SOY",
  heading: "SOBRE MÍ",
  quote: "“Lo que hago en el gimnasio se nota en todo lo demás.”",
  text: "Soy un chico que vive entre el gimnasio, la cancha y la calle con mis amigos. El Muay Thai me ordenó la cabeza: me enseñó a ser constante, a bancarme cuando las cosas cuestan y a respetar a todos. Cuando no entreno, ando en bici, juego a la compu, escucho música o salgo a comer sushi.",
  image: { src: "/sobre-mi.jpg", alt: "Lucio Roa con el equipo de entrenamiento" },
  datos: [
    { k: "Deporte", v: "Muay Thai" },
    { k: "Club", v: "Argentinos Juniors" },
    { k: "Comida favorita", v: "Sushi" },
    { k: "En casa", v: "Mi gata" },
    { k: "Fuera del gym", v: "Bici, gaming y música" },
  ],
} as const;

export const muayThai = {
  id: "muay-thai",
  eyebrow: "02 — MI DEPORTE",
  heading: "MUAY THAI",
  text: "El arte de las ocho armas: puños, codos, rodillas y patadas. Entreno varias veces por semana, y cada clase me deja mejor que como entré.",
  fotos: [
    { src: "/mt-1.jpg", alt: "Lucio de espaldas con la remera de entrenamiento" },
    { src: "/mt-2.jpg", alt: "Lucio de perfil en guardia" },
    { src: "/mt-3.jpg", alt: "Lucio con los guantes en alto" },
    { src: "/mt-4.jpg", alt: "Lucio con los guantes blancos" },
    { src: "/mt-5.jpg", alt: "Lucio de cuerpo entero con el equipo completo" },
    { src: "/mt-6.jpg", alt: "Lucio con los guantes apoyados" },
    { src: "/mt-7.jpg", alt: "Lucio en pose de guardia" },
    { src: "/mt-8.jpg", alt: "Lucio de perfil con el rashguard" },
  ],
  valores: [
    { n: "01", title: "DISCIPLINA", text: "Entrenar aunque no tenga ganas." },
    { n: "02", title: "RESPETO", text: "Al profe, al compañero y al rival." },
    { n: "03", title: "CONSTANCIA", text: "Mejorar un poco cada día." },
  ],
} as const;

export const miEquipo = {
  eyebrow: "03 — LO QUE LLEVO AL GYM",
  heading: "MI EQUIPO",
  items: [
    {
      title: "GUANTES",
      text: "Los que más golpes aguantaron.",
      image: { src: "/equipo-guantes.jpg", alt: "Los guantes de Lucio" },
    },
    {
      title: "CAMPERA",
      text: "Para llegar y para irme del gym.",
      image: { src: "/equipo-campera.jpg", alt: "La campera de entrenamiento" },
    },
    {
      title: "BOLSO",
      text: "Todo adentro y nunca falta nada.",
      image: { src: "/equipo-bolso.jpg", alt: "El bolso de entrenamiento" },
    },
    {
      title: "REMERA",
      text: "La que uso para los días importantes.",
      image: { src: "/equipo-remera.jpg", alt: "La remera de competencia" },
    },
  ],
} as const;

export const trayectoria = {
  eyebrow: "04 — TRAYECTORIA",
  heading: "MI CAMINO",
  image: { src: "/trofeo.jpg", alt: "El primer trofeo de Lucio" },
  hitos: [
    {
      year: "2022",
      title: "PRIMERA CLASE",
      text: "Entré al gimnasio sin saber nada. Salí destruido y con ganas de volver.",
    },
    {
      year: "2023",
      title: "PRIMEROS GUANTES",
      text: "Me compré mi propio equipo y empecé a entrenar en serio.",
    },
    {
      year: "2025",
      title: "SESIÓN DE FOTOS",
      text: "Mi primera producción de fotos como peleador.",
    },
    {
      year: "2026",
      title: "MI PRIMER TROFEO",
      text: "El premio a todo el esfuerzo. Y es solo el principio.",
    },
  ],
} as const;

export const argentinos = {
  id: "argentinos",
  eyebrow: "05 — MI CLUB",
  heading: "SOY DEL BICHO.",
  text: "Argentinos Juniors, La Paternal. El Semillero del Mundo, el club donde debutó Maradona. Rojo y blanco de toda la vida: lo llevo en el pecho cuando voy a la cancha y cuando me subo a entrenar.",
  chips: ["La Paternal", "Estadio Diego A. Maradona", "Semillero del Mundo"],
  image: { src: "/argentinos.jpg", alt: "La hinchada de Argentinos Juniors en la cancha" },
} as const;

export const fueraDelGym = {
  eyebrow: "06 — MI DÍA A DÍA",
  heading: "FUERA DEL GYM",
  text: "No todo es entrenar. Estas son las cosas que hago cuando me saco los guantes.",
  /** alto relativo de cada foto, para armar el mosaico como en el diseño */
  columnas: [
    [
      { src: "/gym-bici.jpg", alt: "Saliendo en bici de noche", caption: "Salir en bici de noche", alto: 460 },
      { src: "/gym-calles.jpg", alt: "Las calles del barrio", caption: "Las calles de mi barrio", alto: 240 },
    ],
    [
      { src: "/gym-gaming.jpg", alt: "La compu lista para jugar", caption: "Gaming con los pibes", alto: 330 },
      { src: "/gym-musica.jpg", alt: "La música que escucha Lucio", caption: "La música que me acompaña", alto: 370 },
    ],
    [
      { src: "/gym-playa.jpg", alt: "Vacaciones en la playa con amigos", caption: "Vacaciones en la playa", alto: 480 },
      { src: "/gym-detalles.jpg", alt: "Una flor en la vereda", caption: "Pequeños detalles", alto: 220 },
    ],
    [
      { src: "/gym-vida.jpg", alt: "Un rincón del día a día", caption: "Vida diaria", alto: 300 },
      { src: "/gym-antes.jpg", alt: "Lucio antes de entrenar", caption: "Antes de entrenar", alto: 400 },
    ],
  ],
} as const;

export const loQueComo = {
  eyebrow: "07 — COMIDA",
  heading: "LO QUE COMO",
  titulo: "SUSHI > TODO.",
  text: "Entrenar da hambre. Mi plan favorito después del gym es una buena tabla de sushi, pero también me banco una buena pasta o lo que haya en casa.",
  image: { src: "/comida-sushi.jpg", alt: "Una tabla de sushi" },
  extras: [
    { src: "/comida-almuerzo.jpg", alt: "Un almuerzo", caption: "Almuerzo" },
    { src: "/comida-cena.jpg", alt: "Una cena con amigos", caption: "Cena con amigos" },
  ],
} as const;

export const miGente = {
  id: "mi-gente",
  eyebrow: "08 — LOS QUE ME BANCAN",
  heading: "MI GENTE",
  personas: [
    {
      title: "MIS AMIGOS",
      text: "Los de siempre. Con ellos voy a todos lados.",
      image: { src: "/gente-amigos.jpg", alt: "Lucio con sus amigos" },
      /** inclinación en grados, para el efecto de foto pegada */
      giro: -2.5,
    },
    {
      title: "LAS SALIDAS",
      text: "Las noches que después se cuentan mil veces.",
      image: { src: "/gente-salidas.jpg", alt: "Una salida con amigos" },
      giro: 1.5,
    },
    {
      title: "MI GATA",
      text: "La que me espera cuando vuelvo del gym.",
      image: { src: "/gente-gata.jpg", alt: "La gata de Lucio" },
      giro: 2.5,
    },
  ],
} as const;

export const contacto = {
  id: "contacto",
  eyebrow: "09 — CONTACTO",
  heading: "¿HABLAMOS?",
  text: "Si querés entrenar conmigo, sacarme fotos o charlar de Argentinos, escribime.",
  botones: [
    { label: "Instagram", href: "https://instagram.com/lucio_roa_" },
    { label: "TikTok", href: "https://tiktok.com/@lucio_roa_" },
    { label: "Mail", href: "mailto:hola@lucioroa.com" },
  ],
} as const;

export const footer = {
  frase: "ENTRENO. COMO MUCHO. BANCO AL BICHO.",
  handle: site.handle,
  handleHref: "https://instagram.com/lucio_roa_",
} as const;
