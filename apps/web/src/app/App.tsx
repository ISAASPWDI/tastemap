import { Header } from '@/components/layout/Header';
import { MapPanel } from '@/components/layout/MapPanel';
import { Sidebar } from '@/components/layout/Sidebar';

/**
 * Escritorio: panel lateral fijo a la izquierda y mapa a la derecha.
 * Móvil: el mapa arriba y la lista debajo, con scroll de página.
 */
export function App() {
  return (
    <div className="flex h-full flex-col">
      <Header />
      <main className="grid flex-1 grid-rows-[auto_1fr] lg:min-h-0 lg:grid-cols-[minmax(380px,520px)_1fr] lg:grid-rows-1">
        <div className="order-2 lg:order-1 lg:min-h-0 lg:overflow-y-auto">
          <Sidebar />
        </div>
        <div className="order-1 lg:order-2 lg:min-h-0">
          <MapPanel />
        </div>
      </main>
    </div>
  );
}
