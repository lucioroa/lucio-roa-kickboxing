# Portfolio — Lucio Roa

Portfolio personal de Lucio Roa: Muay Thai, Argentinos Juniors y todo lo que
hace cuando se saca los guantes. Hecho como Trabajo Práctico (ORT).

**En vivo:** https://lucio-roa-kickboxing.vercel.app
**Diseño:** Figma — *Moodboard Landing* → frame `Portfolio - Landing`

---

## Cómo lo corro en mi compu

```bash
npm install      # baja las dependencias (una sola vez)
npm run dev      # levanta el sitio en http://localhost:3000
```

| Comando | Qué hace |
|---|---|
| `npm run dev` | Modo desarrollo. Se actualiza solo al guardar un archivo. |
| `npm run build` | Compila el sitio para producción. Si hay un error, lo avisa acá. |
| `npm start` | Corre el sitio ya compilado (hay que hacer `build` antes). |
| `npm run lint` | Revisa que el código esté bien escrito. |
| `npm run typecheck` | Revisa que no haya errores de tipos de TypeScript. |

> Si cambiás una foto y seguís viendo la vieja, borrá la carpeta `.next` y
> volvé a levantar el server: Next guarda en caché las imágenes optimizadas.

---

## Las tecnologías, una por una

### Next.js 16
Es el **framework** que organiza todo el sitio. React por sí solo te deja armar
componentes pero no te dice cómo hacer las páginas ni el servidor; Next.js se
encarga de eso.

Lo que usamos acá:

- **App Router** (`src/app/`): cada carpeta con un `page.tsx` es una página.
  Este sitio es de una sola página, así que solo hay `src/app/page.tsx`.
- **Server Components**: por defecto los componentes se renderizan *en el
  servidor* y al navegador llega HTML ya armado. Carga más rápido y Google lo
  lee bien. Los que necesitan interactividad llevan `"use client"` arriba: acá
  son solo dos, `Nav.tsx` y `Reveal.tsx`.
- **`next/image`**: optimiza las 36 fotos automáticamente (las sirve en el
  tamaño justo y en formatos modernos como WebP).
- **`next/font`**: descarga las tipografías de Google en el build y las sirve
  desde nuestro propio dominio. No hay pedidos a Google cuando alguien entra.
- **Metadata API**: el objeto `metadata` en `layout.tsx` genera los `<meta>`
  del `<head>` para SEO y para las previews de WhatsApp/Instagram.

### React 19
Es la **librería de interfaz**. Todo lo que ves está armado con componentes:
funciones que devuelven algo parecido a HTML (se llama JSX).

Ejemplo real, de `MiMundo.tsx`:

```tsx
{miMundo.cards.map((c, i) => (
  <Reveal className="mundo-card" key={c.title} delay={i * 70}>
    ...
  </Reveal>
))}
```

Recorre la lista de tarjetas y dibuja una por cada una, cada una con 70ms más
de retardo que la anterior. Si agregás una séptima tarjeta en `content.ts`,
aparece sola.

Se usa el hook **`useState`** (en `Nav.tsx`, para saber si la página está
scrolleada) y **`useEffect`** (en `Reveal.tsx`, para el IntersectionObserver).

### TypeScript
Es **JavaScript con tipos**: te avisa de los errores *mientras escribís*, antes
de que el sitio se rompa en el navegador. Para chequear todo: `npm run typecheck`.

### Tailwind CSS v4
Es el sistema de **estilos**. La novedad de la v4 es que ya no hay archivo
`tailwind.config.js`: la configuración vive en el CSS, en el bloque `@theme`
de `src/app/globals.css`.

Ahí están los tokens sacados del diseño de Figma:

```css
@theme {
  --color-crema: #f5f0e8;   /* el fondo de toda la página */
  --color-tinta: #121212;   /* el negro de los títulos */
  --color-rojo:  #e30513;   /* el rojo de Argentinos y los acentos */
  --color-gris:  #595959;   /* los párrafos */
}
```

Si cambiás `--color-rojo`, cambia el rojo en todo el sitio de una sola vez.

### Las tipografías
El diseño usa tres, y cada una tiene su rol:

| Fuente | Dónde se usa |
|---|---|
| **Anton** | Todos los títulos en mayúscula: `HOLA, SOY`, `MI MUNDO`, `MUAY THAI`, `SOY DEL BICHO.` |
| **AR One Sans** | El nombre `Lucio Roa`, `SUSHI > TODO.` y `¿HABLAMOS?`. Es una fuente *variable*: el eje `ARRR` controla el redondeo de las letras. |
| **Inter** | Los párrafos, el menú y los datos. |

### ESLint
Revisa el código y marca errores comunes y malas prácticas (por ejemplo, usar
`<img>` en vez de `next/image`). Se corre con `npm run lint`.

---

## Cómo está organizado

```
portfolio-tp/
├── public/                   ← las 36 fotos (se acceden como "/hero.jpg")
├── src/
│   ├── app/
│   │   ├── layout.tsx        ← el "marco": las 3 fuentes, metadatos, <html>
│   │   ├── page.tsx          ← la home: ordena las 11 secciones
│   │   └── globals.css       ← todos los estilos + los tokens de Tailwind
│   ├── components/           ← una sección del sitio por archivo
│   │   ├── Nav.tsx           ← menú de arriba (se vuelve sólido al scrollear)
│   │   ├── Hero.tsx          ← "HOLA, SOY Lucio Roa."
│   │   ├── MiMundo.tsx       ← las 6 tarjetas
│   │   ├── SobreMi.tsx       ← 01 — quién soy
│   │   ├── MuayThai.tsx      ← 02 — bloque negro con 8 fotos y 3 valores
│   │   ├── MiEquipo.tsx      ← 03 — guantes, campera, bolso, remera
│   │   ├── Trayectoria.tsx   ← 04 — la línea de tiempo 2022→2026
│   │   ├── Argentinos.tsx    ← 05 — bloque rojo "SOY DEL BICHO."
│   │   ├── FueraDelGym.tsx   ← 06 — el mosaico de 8 fotos
│   │   ├── LoQueComo.tsx     ← 07 — "SUSHI > TODO."
│   │   ├── MiGente.tsx       ← 08 — las 3 fotos inclinadas
│   │   ├── Contacto.tsx      ← 09 — "¿HABLAMOS?" + botones
│   │   ├── Footer.tsx        ← la barra negra del final
│   │   ├── SectionTitle.tsx  ← el título con el guion rojo, reutilizado
│   │   └── Reveal.tsx        ← la animación al scrollear
│   └── data/
│       └── content.ts        ← ⭐ TODOS los textos y fotos del sitio
├── .env.example              ← plantilla de las variables de entorno
├── vercel.json               ← le dice a Vercel que esto es Next.js
├── next.config.ts
├── postcss.config.mjs        ← engancha Tailwind al build
├── eslint.config.mjs
└── tsconfig.json
```

### Para cambiar un texto o una foto

Se toca **un solo archivo**: [`src/data/content.ts`](src/data/content.ts).

Ahí está todo: los textos de las 11 secciones, los hitos de la línea de tiempo,
los chips de Argentinos y la ruta de cada foto. Los componentes solo leen de
ahí, no hay texto escrito dentro de ningún componente.

Dos cosas que también salen de `content.ts` y no del CSS:

- El **alto de cada foto** del mosaico de "Fuera del gym" (`alto: 460`), que es
  lo que arma el mosaico irregular del diseño.
- La **inclinación** de cada foto de "Mi gente" (`giro: -2.5`), en grados.

Para cambiar una foto: reemplazá el archivo en `public/` con el mismo nombre, o
cambiá la ruta en `content.ts`.

---

## Las animaciones

| Qué | Cómo está hecho |
|---|---|
| Las secciones aparecen al scrollear | `Reveal.tsx`, con `IntersectionObserver` |
| La galería y las tarjetas entran escalonadas | la prop `delay` de `Reveal` |
| El hero entra solo al cargar | `@keyframes subir`, sin esperar al scroll |
| El menú se vuelve sólido al bajar | `Nav.tsx` + la clase `.is-scrolled` |
| Hover en tarjetas, fotos y botones | transiciones de CSS |

Todas animan solo `opacity` y `transform`, que son las dos propiedades que el
navegador puede animar sin recalcular el layout: por eso no traban el scroll.

Si la persona tiene activado **"reducir movimiento"** en su sistema operativo
(se usa por mareos o migrañas), se apaga todo el movimiento y el sitio se ve
igual pero estático.

---

## Responsive

Cuatro escalones, verificados con Chrome en 1440 / 1180 / 900 / 600 / 390 px:

| Ancho | Qué cambia |
|---|---|
| 1180px | "Mi mundo" pasa a 3 columnas, "Sobre mí" y "Mi camino" a una sola, el mosaico a 2 columnas |
| 900px | Se esconde el menú, la foto del hero pasa arriba del texto, las grillas a 1 columna |
| 600px | El mosaico a 1 columna, los botones a todo el ancho, las fotos de "Mi gente" se enderezan |

---

## Variables de entorno

Solo hace falta una. Copiá `.env.example` como `.env.local`:

```bash
cp .env.example .env.local
```

| Variable | Para qué sirve |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | La URL del sitio, para los metadatos (SEO y previews al compartir). Lo que empieza con `NEXT_PUBLIC_` llega al navegador, así que no es secreto. |

`.env.local` está en el `.gitignore`, así que no se sube a GitHub.

> El sitio **no tiene formulario de contacto**: el diseño lo resuelve con los
> botones de Instagram, TikTok y Mail. Por eso no hacen falta `RESEND_API_KEY`
> ni `CONTACT_EMAIL`.

---

## Deploy

El sitio está en **Vercel**, conectado a la rama `main`. Cada push a `main`
compila y publica solo.

El archivo `vercel.json` fija `"framework": "nextjs"`. Está ahí porque el
proyecto en Vercel venía configurado como *Other* de cuando el repo era un
`index.html` suelto, y con ese preset la URL devolvía un 404.
