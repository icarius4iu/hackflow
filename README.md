# HackFlow 🚀

**HackFlow** es una Aplicación de Página Única (SPA) diseñada para poner orden en el caos de los hackatones. Guía a los equipos desde la fase inicial de lluvia de ideas hasta una entrega limpia y bien documentada. Al imponer una gestión inteligente del tiempo (*timeboxing*), una planificación de capacidad transparente y un flujo de trabajo centrado en la calidad, HackFlow asegura que la innovación y la ejecución vayan de la mano.

## 🎯 Visión del Proyecto

La misión principal de HackFlow es eliminar las trampas comunes de los hackatones: el agotamiento (*burnout*), el estrés de último minuto y los proyectos incompletos. Logra esto proporcionando un marco estructurado pero flexible que promueve:

- **Timeboxing Estratégico:** Cada fase del hackatón tiene un propósito y una fecha límite, evitando que el alcance se desborde y manteniendo al equipo enfocado.
- **Planificación de Capacidad Proactiva:** La aplicación fomenta una cultura de transparencia en torno a la carga de trabajo, permitiendo a los equipos identificar y llenar vacíos antes de que se conviertan en cuellos de botella.

---

## ✨ Características Estratégicas Clave

El conjunto de características de HackFlow está diseñado estratégicamente para guiar a los equipos a través de un ciclo de vida de hackatón exitoso.

### 1. Sistema de Fases Dinámico

La interfaz de usuario se adapta dinámicamente a la fase actual del hackatón, asegurando que las herramientas adecuadas estén disponibles en el momento preciso.

| Fase | Objetivo | Elementos Clave de la UI |
| :--- | :--- | :--- |
| **Ideación** | Lluvia de ideas y votación | Pizarra colaborativa, sistema de votación, tabla de clasificación de ideas |
| **Planificación** | Definir tareas y asignar recursos | Tablero Kanban, analizador de capacidad, asignación de tareas |
| **Ejecución** | Construir, revisar y completar tareas | Tablero Kanban con carril de "Revisión en Pares", gráfico de trabajo restante (*burndown*) |

### 2. Analizador de Capacidad y Brechas 📊

Esta característica proporciona una visualización en tiempo real de las horas disponibles de cada miembro del equipo. Ayuda a prevenir el agotamiento al facilitar ver quién está sobrecargado y quién tiene capacidad para ayudar, fomentando una carga de trabajo equilibrada y sostenible.

### 3. Flujo Kanban de Calidad Primero 🥇

Nuestro tablero Kanban no es solo para rastrear tareas; es un compromiso con la calidad. Un carril obligatorio de **"Revisión en Pares"** asegura que cada pieza de código sea revisada por otro miembro del equipo antes de que pueda moverse a "Hecho". Esta regla simple mejora drásticamente la calidad del código y reduce los errores.

---

## 🛠️ Excelencia Técnica (Enfoque en Angular 21)

HackFlow está construido con la última versión de Angular, aprovechando sus características más potentes para crear una aplicación altamente eficiente y mantenible.

- **Signals para Reactividad Ultra-Eficiente:** La gestión del estado está impulsada por Angular Signals. Esto permite una reactividad de grano fino y sin fallos, lo cual es crítico para características como el cronómetro en tiempo real y el sistema de votación colaborativo.

  ```typescript
  // Ejemplo: Un temporizador simple basado en señales
  import { signal } from '@angular/core';

  const remainingTime = signal(3600); // 1 hora en segundos
  const isRunning = signal(false);
  ```

- **100% Standalone Architecture:** The entire application is built with Standalone Components, Directives, and Pipes. This modern architecture simplifies the codebase, improves tree-shakability, and makes lazy loading a breeze.

- **Modern Control Flow & Deferrable Views:** We use Angular's new built-in control flow (`@if`, `@for`, `@switch`) for more intuitive and declarative templates. Deferrable views (`@defer`) are used to lazy load non-critical components, improving initial load times.

  ```html
  <!-- Example: Using @for with the mandatory track expression -->
  @for (task of tasks(); track task.id) {
    <app-task-card [task]="task" />
  }
  ```

- **Server-Side Rendering (SSR) with Hydration:** The application uses Angular's built-in SSR and hydration to deliver a fast initial page load and a seamless user experience.

---

## 🔥 Firebase Integration

HackFlow leverages the power of Firebase for its backend services, ensuring scalability, security, and real-time collaboration.

- **Firestore Realtime Database:** The collaborative brainstorming and voting features are powered by Firestore's real-time capabilities. This allows team members to see updates instantly without needing to refresh the page.

- **Security Rules:** Firestore Security Rules are used to protect each team's data. Rules are configured to ensure that only authenticated team members can access their own project data.

  ```json
  // Example: Firestore security rule
  {
    "rules": {
      "projects": {
        "$projectId": {
          ".read": "auth.uid != null && root.child('projects').child($projectId).child('members').child(auth.uid).exists()",
          ".write": "auth.uid != null && root.child('projects').child($projectId).child('members').child(auth.uid).exists()"
        }
      }
    }
  }
  ```

---

## 🚀 Installation & Deployment

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/your-username/hackflow.git
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Run the development server:
    ```bash
    ng serve
    ```

### Deployment

The application is deployed to Firebase Hosting.

1.  Install the Firebase CLI:
    ```bash
    npm install -g firebase-tools
    ```
2.  Login to Firebase:
    ```bash
    firebase login
    ```
3.  Deploy the application:
    ```bash
    firebase deploy --only hosting
    ```

---

## 🏁 The "Clean Delivery" Vision

HackFlow is more than just a project management tool; it's a philosophy. It's about helping developers deliver products that are not only innovative but also well-crafted, bug-free, and accompanied by the necessary documentation. By the end of the hackathon, your team will have a product that is ready to be presented with confidence.
