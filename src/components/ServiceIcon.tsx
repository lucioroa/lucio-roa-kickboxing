/* Los tres iconos del bloque "El plan", dibujados en SVG.
   Se eligen por nombre desde content.ts (icon: "glove" | ...). */

const paths: Record<string, React.ReactNode> = {
  glove: (
    <path d="M7 11V7a3 3 0 0 1 6 0v1M17 11V9.5a2 2 0 0 1 4 0V14a7 7 0 0 1-7 7h-2a7 7 0 0 1-6.3-4L4 13.5a1.8 1.8 0 0 1 2.6-2.4L8 12.5" />
  ),
  nutrition: (
    <>
      <path d="M12 3c-1.5 2-2 3.6-2 5a4 4 0 0 0 8 0c0-1.4-.5-3-2-5-1 1.3-1.5 1.3-2 0-.5 1.3-1 1.3-2 0Z" />
      <path d="M5 13a7 7 0 0 0 14 0c0-3-2-5-7-5s-7 2-7 5Z" />
    </>
  ),
  people: (
    <path d="M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm8 2a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2 20c0-3.3 2.7-6 6-6s6 2.7 6 6M14 20c.3-2.2 1.8-4 3.8-4.6" />
  ),
};

export default function ServiceIcon({ name }: { name: string }) {
  return (
    <svg
      className="ic"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      aria-hidden="true"
    >
      {paths[name] ?? null}
    </svg>
  );
}
