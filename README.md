# Portfolio — Lucio Roa · Kickboxing & K1

Sitio personal de Lucio Roa, peleador de Kickboxing y K1 en Paternal, Buenos Aires.
Hecho como Trabajo Práctico (ORT).

**En vivo:** https://lucio-roa-kickboxing.vercel.app

---

## Cómo lo corro en mi compu

```bash
npm install      # baja las dependencias (una sola vez)
npm run dev      # levanta el sitio en http://localhost:3000
```

Otros comandos útiles:

| Comando | Qué hace |
|---|---|
| `npm run dev` | Modo desarrollo. Se actualiza solo al guardar un archivo. |
| `npm run build` | Compila el sitio para producción. Si hay un error, lo avisa acá. |
| `npm start` | Corre el sitio ya compilado (hay que hacer `build` antes). |
| `npm run lint` | Revisa que el código esté bien escrito. |
| `npm run typecheck` | Revisa que no haya errores de tipos de TypeScript. |

---

## Las tecnologías, una por una

### Next.js 16
Es el **framework** que organiza todo el sitio. Por sí solo, React te deja armar
componentes pero no te dice cómo hacer las páginas, las rutas ni el servidor.
Next.js se encarga de eso.

Lo que usamos de Next.js acá:

- **App Router** (la carpeta `src/app/`): cada carpeta con un `page.tsx` es una
  página. Como este sitio es de una sola página, solo hay `src/app/page.tsx`.
- **Server Components**: por defecto los componentes se renderizan *en el
  servidor* y al navegador llega HTML ya armado. Eso hace que cargue más rápido
  y que Google lo lea bien. Los componentes que necesitan interactividad llevan
  `"use client"` arriba (en este proyecto, solo `Contact.tsx`).
- **Route Handlers** (`src/app/api/contact/route.ts`): código de servidor que
  atiende pedidos HTTP. Es el que manda el mail del formulario.
- **`next/image`**: optimiza las fotos automáticamente (las sirve en el tamaño
  justo y en formatos modernos como WebP).
- **`next/font`**: descarga las tipografías de Google en el build y las sirve
  desde nuestro propio dominio. Así no hay pedidos a servidores de Google
  cuando alguien entra.
- **Metadata API**: el objeto `metadata` en `src/app/layout.tsx` genera los
  `<meta>` del `<head>` para SEO y para las previews de WhatsApp/Instagram.

### React 19
Es la **librería de interfaz**. Todo lo que ves está armado con componentes de
React: funciones que devuelven algo parecido a HTML (se llama JSX).

Ejemplo real del proyecto, `Stats.tsx`:

```tsx
{stats.map((stat) => (
  <div className="stat" key={stat.label}>
    <div className="num">{stat.num}</div>
    <div className="label">{stat.label}</div>
  </div>
))}
```

Eso recorre la lista de datos y dibuja un bloque por cada uno. Si mañana agregás
un cuarto dato en `content.ts`, aparece solo — no hay que tocar el componente.

En este proyecto se usa el hook **`useState`** (en `Contact.tsx`) para recordar
en qué estado está el formulario: `idle`, `sending`, `ok` o `error`.

### TypeScript
Es **JavaScript con tipos**. Te avisa de los errores *mientras escribís*, antes
de que el sitio se rompa en el navegador.

Por ejemplo, en `Contact.tsx`:

```ts
type Status = "idle" | "sending" | "ok" | "error";
```

Eso dice que la variable solo puede tener uno de esos cuatro valores. Si escribís
`setStatus("enviado")` por error, TypeScript te marca el problema al instante.

Para chequear todo el proyecto: `npm run typecheck`.

### Tailwind CSS v4
Es el sistema de **estilos**. La novedad de la v4 es que ya no hay archivo
`tailwind.config.js`: la configuración vive directo en el CSS, en el bloque
`@theme` de `src/app/globals.css`.

```css
@import "tailwindcss";

@theme {
  --color-accent: #d81b2b;   /* el rojo del sitio */
  --color-gold:   #c79a4b;   /* el dorado de los detalles */
  --font-display: var(--font-anton), system-ui, sans-serif;
}
```

Esos tokens son la fuente de verdad de los colores y las tipografías. Si cambiás
`--color-accent`, cambia el rojo en todo el sitio de una sola vez.

### Resend
Es el **servicio que manda los mails** del formulario de contacto. Cuando alguien
aprieta "Enviar consulta", el navegador le pega a `/api/contact`, y ese código
—que corre en el servidor, no en el navegador— usa Resend para mandarte el mail.

La clave de la API nunca llega al navegador: vive solo en el servidor como
variable de entorno. Por eso el formulario es una ruta de API y no un `fetch`
directo desde el componente.

### ESLint
Revisa el código y marca errores comunes y malas prácticas (por ejemplo, usar
`<img>` en lugar de `next/image`). Se corre con `npm run lint`.

---

## Cómo está organizado

```
portfolio-tp/
├── public/                  ← las 9 fotos (se acceden como "/hero.jpg")
├── src/
│   ├── app/
│   │   ├── layout.tsx       ← el "marco" de todas las páginas: fuentes, metadatos, <html>
│   │   ├── page.tsx         ← la home: ordena las secciones una abajo de la otra
│   │   ├── globals.css      ← todos los estilos + los tokens de Tailwind
│   │   └── api/contact/
│   │       └── route.ts     ← recibe el formulario y manda el mail
│   ├── components/          ← una sección del sitio por archivo
│   │   ├── TopBar.tsx       ← barra fija de arriba
│   │   ├── Hero.tsx         ← foto grande con el nombre
│   │   ├── Stats.tsx        ← franja de datos (18 / K1 / Paternal)
│   │   ├── About.tsx        ← "Quién te entrena"
│   │   ├── BreakBanner.tsx  ← corte con foto: "Disciplina. Constancia. Resultados."
│   │   ├── Services.tsx     ← las 3 tarjetas del plan
│   │   ├── ServiceIcon.tsx  ← los iconos SVG de esas tarjetas
│   │   ├── Gallery.tsx      ← la grilla de 6 fotos
│   │   ├── Contact.tsx      ← el formulario (único componente de cliente)
│   │   └── Footer.tsx       ← el pie
│   └── data/
│       └── content.ts       ← ⭐ TODOS los textos y fotos del sitio
├── .env.example             ← plantilla de las variables de entorno
├── next.config.ts
├── postcss.config.mjs       ← engancha Tailwind al build
├── eslint.config.mjs
└── tsconfig.json
```

### Para cambiar un texto o una foto

Se toca **un solo archivo**: [`src/data/content.ts`](src/data/content.ts).

Ahí está todo: el título, la bio, los tres datos de la franja, las tarjetas del
plan, los textos del formulario y la ruta de cada foto. Los componentes solo leen
de ahí, así que no hace falta entrar a ninguno.

Para cambiar una foto, reemplazá el archivo en `public/` manteniendo el mismo
nombre, o cambiá la ruta en `content.ts`.

---

## Variables de entorno

El formulario necesita tres variables. Copiá `.env.example` como `.env.local`:

```bash
cp .env.example .env.local
```

y completá:

| Variable | Para qué sirve | ¿Secreta? |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | La URL del sitio. Se usa en los metadatos (SEO, previews al compartir). | No — lo que empieza con `NEXT_PUBLIC_` llega al navegador. |
| `RESEND_API_KEY` | La clave de [resend.com](https://resend.com/api-keys) para mandar los mails. Empieza con `re_`. | **Sí.** Nunca la subas al repo. |
| `CONTACT_EMAIL` | El mail donde querés recibir las consultas. | Sí. |

`.env.local` está en el `.gitignore`, así que no se sube a GitHub. En Vercel las
mismas tres variables se cargan en **Settings → Environment Variables**.

Si falta alguna, el sitio carga igual, pero el formulario devuelve un error y lo
deja anotado en los logs del servidor.

---

## Deploy

El sitio está en **Vercel**, conectado a la rama `main` de este repo. Cada vez que
se hace push a `main`, Vercel compila y publica solo.

En Vercel, **Settings → General → Framework Preset** tiene que decir **Next.js**
para que detecte el build correctamente.
