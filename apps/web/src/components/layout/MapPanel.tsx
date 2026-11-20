/** Contenedor del mapa. MapLibre, pines y leyenda llegan en la sección 3. */
export function MapPanel() {
  return (
    <section
      aria-label="Map"
      className="relative min-h-72 overflow-hidden bg-muted lg:min-h-0"
      style={{
        backgroundImage:
          'linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)',
        backgroundSize: '48px 48px',
      }}
    >
      <Legend />
    </section>
  );
}

function Legend() {
  return (
    <ul className="absolute top-4 right-4 space-y-1.5 rounded-xl border border-line bg-surface/95 px-3.5 py-2.5 text-xs font-medium shadow-sm">
      <li className="flex items-center gap-2">
        <span className="size-2.5 rounded-full bg-brand" aria-hidden /> Been · ranked
      </li>
      <li className="flex items-center gap-2">
        <span className="size-2.5 rounded-full bg-amber" aria-hidden /> Want to try
      </li>
    </ul>
  );
}
