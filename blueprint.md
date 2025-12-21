# Blueprint: Plan de Desarrollo de la Aplicación

## 1. Descripción General

Esta aplicación es un panel de control de desarrollo versátil diseñado para equipos ágiles. Proporciona herramientas para gestionar flujos de trabajo, visualizar métricas de entrega, facilitar sesiones de lluvia de ideas y realizar un seguimiento de la carga de trabajo del equipo. La arquitectura está construida sobre Angular, aprovechando componentes standalone para un diseño modular y mantenible.

## 2. Estructura del Proyecto

La estructura del proyecto está organizada en dos directorios principales dentro de `src/app`:

- **`pages`**: Contiene los componentes de nivel superior que actúan como páginas individuales en la aplicación. Cada página corresponde a una ruta principal.
- **`components`**: Contiene componentes reutilizables que se utilizan en varias páginas o componentes complejos. Estos se organizan en subdirectorios según la función o la página a la que pertenecen.

Esta separación ayuda a mantener un código base limpio y escalable.

### Estructura de Directorios

```
src/app/
├── pages/
│   ├── brainstorming/
│   ├── delivery-metrics/
│   ├── kanban/
│   └── workload/
├── components/
│   ├── brainstorming/
│   ├── delivery-metrics/
│   ├── kanban/
│   └── shared/
├── dashboard/
└── app.routes.ts
```

## 3. Componentes y Páginas

A continuación se detallan los componentes y páginas clave de la aplicación.

### Páginas

- **`DashboardComponent`**: La página de inicio que da la bienvenida al usuario.
- **`BrainstormingComponent`**: Una página para sesiones de lluvia de ideas y mapas mentales.
- **`DeliveryMetricsComponent`**: Una página para visualizar las métricas de entrega del equipo.
- **`KanbanComponent`**: Un tablero Kanban para la gestión de tareas.
- **`WorkloadComponent`**: Una página para visualizar la carga de trabajo del equipo.

### Componentes

- **Componentes de Brainstorming**: (`BrainstormingHeaderComponent`, `BrainstormingSidebarComponent`, etc.) - Componentes específicos para la página de lluvia de ideas.
- **Componentes de Delivery Metrics**: (`DeliveryMetricsHeaderComponent`, `DeliveryMetricsSidebarComponent`, etc.) - Componentes específicos para la página de métricas de entrega.
- **Componentes de Kanban**: (`KanbanHeaderComponent`, `KanbanBoardHeaderComponent`, etc.) - Componentes específicos para la página del tablero Kanban.

## 4. Sistema de Rutas

El enrutamiento de la aplicación se gestiona en `src/app/app.routes.ts` y utiliza la carga diferida (lazy loading) para cargar los componentes de la página de forma asincrónica.

- **`/dashboard`**: Carga el `DashboardComponent`.
- **`/brainstorming`**: Carga el `BrainstormingComponent`.
- **`/delivery-metrics`**: Carga el `DeliveryMetricsComponent`.
- **`/kanban`**: Carga el `KanbanComponent`.
- **`/workload`**: Carga el `WorkloadComponent`.

## 5. Estilo y Diseño

La aplicación sigue un enfoque de diseño moderno y limpio, utilizando CSS nativo para el estilo. La paleta de colores, la tipografía y el diseño están pensados para ser intuitivos y visualmente atractivos, con un enfoque en la experiencia del usuario.
