# Tastemap.

**Un mapa personal de restaurantes con un ranking honesto.** En lugar de poner estrellas, comparas cada lugar nuevo
contra los que ya conoces ("¿cuál te gustó más?"). Así tu #3 de verdad es mejor que tu #4, sin listas llenas de
cinco estrellas iguales.

> Proyecto full-stack de portafolio basado en el reto *Restaurant ranking app* de Frontend Mentor, extendido con
> backend propio, autenticación y persistencia.

**Stack:** React 19 · TypeScript · Tailwind CSS 4 · Vite · NestJS · PostgreSQL · Drizzle ORM · Zod · TanStack Query ·
Zustand · MapLibre GL · Vitest

---

## ¿Qué hace?

| Funcionalidad | Descripción |
|---|---|
| **Ranking head-to-head** | Al agregar un restaurante donde ya comiste, la app te hace unas pocas preguntas del tipo "¿este o aquel?" y lo ubica en el puesto exacto de tu lista |
| **Mapa de tu gusto** | Cada lugar aparece en el mapa con su número de ranking: verde si ya fuiste, ámbar si lo quieres probar |
| **Ranked / Want to try** | Dos listas: lo que ya probaste (clasificado) y lo pendiente |
| **Filtros y búsqueda** | Filtra por tipo de cocina y busca entre tus lugares al instante |
| **Úsala sin registrarte** | La app funciona completa como invitado. Si luego creas una cuenta, tus datos se suben al servidor sin perder nada |
| **Modo oscuro** | Respeta la preferencia del sistema y recuerda tu elección |

---

## Cómo funciona por dentro

### 1. El ranking: búsqueda binaria con comparaciones humanas

Ordenar por comparación es lo mismo que hace un algoritmo de ordenamiento, solo que quien compara es una persona.
Para insertar un lugar nuevo en una lista ya ordenada se usa **inserción binaria**: siempre se pregunta por el lugar
del medio del tramo que todavía es posible, y cada respuesta descarta la mitad.

```
Lista actual:  1. Brat   2. Tayyabs   3. St. JOHN   4. Padella   5. BAO   6. Dishoom   7. Xu
Nuevo lugar:   Kiln

¿Kiln o Padella (#4, el del medio)?  → Kiln     → Kiln va en el puesto 1, 2, 3 o 4
¿Kiln o Tayyabs (#2)?                → Tayyabs  → Kiln va en el puesto 3 o 4
¿Kiln o St. JOHN (#3)?               → Kiln     → Kiln queda en el puesto 3
```

- Con **N** lugares se necesitan como mucho **⌈log₂(N+1)⌉** preguntas: 3 para 7 lugares y 7 para 100.
  Clasificar sigue siendo rápido aunque la lista crezca.
- La lógica es **pura** (sin React ni base de datos), vive en `packages/shared` y la usan **igual** el frontend y el
  backend. El frontend conduce las preguntas sin ir al servidor. El servidor **repite** las respuestas contra la
  lista real antes de guardar, así que si la lista cambió en otro dispositivo rechaza el ranking en lugar de
  corromperlo.

### 2. Cómo se guarda el orden: índices fraccionales

Guardar el puesto como un número (`position = 3`) obliga a reescribir todas las filas de abajo cada vez que se
inserta algo. En cambio, cada lugar recibe una **clave ordenable** (`"a0"`, `"a1"`…), y para insertar entre dos
lugares se genera una clave que cae entre las dos (entre `"a0"` y `"a1"` va `"a0V"`). Insertar o mover un lugar
actualiza **una sola fila**, sea cual sea el tamaño de la lista. Es la misma técnica que usan Figma o Linear para
ordenar elementos.

### 3. Login que no bloquea

```mermaid
flowchart LR
    U[Usuario] --> APP[App web]
    APP -->|sin cuenta| LOCAL[(Datos locales<br/>en el navegador)]
    APP -->|con cuenta| API[API NestJS]
    API --> DB[(PostgreSQL)]
    LOCAL -.->|al iniciar sesión<br/>se importan| API
```

El acceso a los datos está detrás de una sola interfaz con dos implementaciones (**patrón Strategy**): una guarda
en el navegador y otra habla con la API. La interfaz de usuario no sabe cuál está usando, así que **no hace falta
registrarse para usar la app**. Al crear una cuenta, lo que se guardó como invitado se importa al servidor.

### 4. Pocas llamadas al servidor

- Lo que ya se consultó **no se vuelve a pedir**: la caché de TanStack Query se guarda en el navegador y sobrevive
  a recargas.
- Después de guardar un cambio, la respuesta del servidor actualiza la caché directamente, sin volver a pedir la
  lista entera.
- La búsqueda de restaurantes se cachea por consulta normalizada (`"Café  SOHO"` = `"cafe soho"`) en el navegador
  **y** en la base de datos, así que una búsqueda repetida nunca llega al proveedor externo.

---

## Arquitectura

```mermaid
flowchart TB
    subgraph monorepo [Monorepo pnpm]
        WEB["apps/web<br/>React + Vite + Tailwind"]
        API["apps/api<br/>NestJS"]
        SHARED["packages/shared<br/>Contratos Zod + algoritmo de ranking"]
    end
    WEB --> SHARED
    API --> SHARED
    WEB -- HTTPS / JSON --> API
    API --> PG[(PostgreSQL)]
    API --> OSM[OpenStreetMap<br/>búsqueda de lugares]
    WEB --> TILES[CARTO / MapLibre<br/>tiles del mapa]
```

**¿Por qué un monorepo?** El frontend y el backend comparten los contratos (esquemas Zod) y el algoritmo de
ranking. Si cambia un campo, TypeScript marca el error en ambos lados en el mismo commit; nunca quedan
desincronizados.

### Decisiones técnicas

| Decisión | Elección | Motivo |
|---|---|---|
| Backend | Monolito modular en NestJS (`auth`, `places`, `library`, `ranking`) | Un dominio y un equipo: los microservicios solo agregarían costo operativo |
| Base de datos | PostgreSQL + Drizzle ORM | El ranking es un orden total con unicidad y transacciones: es un problema relacional. En desarrollo se usa **PGlite** (Postgres embebido), así que no hace falta Docker |
| Validación | Zod, con los mismos esquemas en front y back | Un único contrato entre ambos lados |
| Estado en el front | TanStack Query (datos del servidor) + Zustand (estado de UI) | Cada herramienta para su tipo de estado |
| Autenticación | Propia: contraseñas con scrypt, JWT de vida corta en memoria y refresh token rotativo en cookie `httpOnly` | El token no es accesible desde JavaScript (mitiga XSS) y la rotación detecta tokens robados |
| Mapa | MapLibre GL + tiles de CARTO | Open source y sin costo por carga del mapa |
| Estilos | Tailwind 4 con tokens semánticos (`bg-surface`, `text-ink`) en variables CSS | El modo oscuro solo redefine las variables; los componentes no cambian |

### Patrones de diseño

- **Strategy / Ports & Adapters:** el almacenamiento (local o API) y el proveedor de búsqueda de lugares
  (OpenStreetMap, Foursquare o un mock en tests) son intercambiables sin tocar la lógica.
- **Repository:** el acceso a la base de datos está aislado detrás de interfaces, y la lógica de negocio se prueba
  sin base de datos.
- **Domain Service puro:** el algoritmo de ranking no depende de ningún framework y tiene tests unitarios
  exhaustivos.
- **Unit of Work:** las comparaciones y la nueva posición se guardan en una sola transacción.
- **Optimistic UI:** la interfaz se actualiza al instante y se corrige si el servidor rechaza el cambio.

### Seguridad (OWASP Top 10)

- Cada consulta está filtrada por el usuario autenticado, para evitar el acceso a datos ajenos (*Broken Access Control*).
- Todas las entradas se validan con Zod en el borde de la API.
- Limitación de peticiones (rate limiting), sobre todo en login y en la búsqueda externa.
- Cabeceras seguras con `helmet`, CORS restringido y cookies `httpOnly`, `Secure` y `SameSite`.
- Las claves de servicios externos viven solo en el backend.

---

## Estructura

```
tastemap/
├── apps/
│   ├── web/                 React 19 + Vite + Tailwind 4
│   │   └── src/
│   │       ├── app/         composición de la app
│   │       ├── components/  layout y UI reutilizable
│   │       └── features/    código por funcionalidad (theme, library, map, ranking…)
│   └── api/                 NestJS (en construcción)
└── packages/
    └── shared/              contratos Zod + algoritmo de ranking (con tests)
```

---

## Estado del proyecto

El proyecto se construye por secciones; cada una es un incremento funcional y probado.

- [x] **1. Base:** monorepo, contratos y algoritmo de ranking con tests, esqueleto web y modo oscuro
- [ ] **2. Modo invitado:** lista clasificada, pestañas, filtros por cocina, búsqueda y datos de ejemplo
- [ ] **3. Mapa:** pines numerados, leyenda y sincronización entre mapa y lista
- [ ] **4. Agregar y clasificar:** alta de lugares, comparación head-to-head, deshacer
- [ ] **5. API base:** NestJS, base de datos, migraciones, seguridad
- [ ] **6. Autenticación propia**
- [ ] **7. API de biblioteca y ranking**
- [ ] **8. Búsqueda de restaurantes con caché**
- [ ] **9. Integración front ↔ API e importación de invitado**
- [ ] **10. CI/CD y despliegue**

---

## Ejecutar en local

Requisitos: **Node 24** (ver `.nvmrc`) y **pnpm 12**.

```bash
pnpm install
pnpm --filter @tastemap/web dev   # http://localhost:5173

pnpm test        # tests de todos los paquetes
pnpm typecheck   # verificación de tipos
pnpm build       # build de producción
```
