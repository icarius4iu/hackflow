import { Injectable, signal } from '@angular/core';

// --- INTERFACES DE DATOS ---

export interface KanbanCard {
  id: string;
  title: string;
  description: string;
  assignee: { name: string; avatar: string };
  tags: string[];
}

export interface KanbanColumn {
  id: string;
  title: string;
  cards: KanbanCard[];
}

export interface BrainstormingIdea {
  id: string;
  content: string;
  position: { x: number; y: number };
  size: { width: number; height: number };
}

export interface DeliveryMetrics {
  leadTime: { value: number; trend: 'up' | 'down' | 'stable' };
  cycleTime: { value: number; trend: 'up' | 'down' | 'stable' };
  releaseFrequency: { value: string; trend: 'up' | 'down' | 'stable' };
  changeFailureRate: { value: number; trend: 'up' | 'down' | 'stable' };
}

export interface WorkloadMember {
  name: string;
  avatar: string;
  tasks: number;
  capacity: number;
}


@Injectable({
  providedIn: 'root',
})
export class DataService {

  // --- DATOS KANBAN ---
  kanbanData = signal<KanbanColumn[]>([
    {
      id: 'col-1',
      title: 'To Do',
      cards: [
        { id: 'c-1', title: 'Diseñar el nuevo dashboard', description: 'Crear un mockup de alta fidelidad en Figma', assignee: { name: 'Ana', avatar: 'avatar1.png' }, tags: ['UI/UX', 'Diseño'] },
        { id: 'c-2', title: 'Configurar el entorno de desarrollo', description: 'Instalar dependencias y configurar la base de datos', assignee: { name: 'Carlos', avatar: 'avatar2.png' }, tags: ['DevOps'] },
      ],
    },
    {
      id: 'col-2',
      title: 'In Progress',
      cards: [
        { id: 'c-3', title: 'Desarrollar la API de autenticación', description: 'Implementar endpoints para login y registro', assignee: { name: 'Laura', avatar: 'avatar3.png' }, tags: ['Backend'] },
      ],
    },
    {
      id: 'col-3',
      title: 'Done',
      cards: [
        { id: 'c-4', title: 'Investigar librerías de gráficos', description: 'Evaluar D3.js, Chart.js y Highcharts', assignee: { name: 'Pedro', avatar: 'avatar4.png' }, tags: ['Frontend', 'Investigación'] },
      ],
    },
  ]);

  // --- DATOS BRAINSTORMING ---
  brainstormingIdeas = signal<BrainstormingIdea[]>([
    { id: 'idea-1', content: 'Plataforma de e-learning gamificada', position: { x: 100, y: 150 }, size: { width: 150, height: 80 } },
    { id: 'idea-2', content: 'App para conectar músicos locales', position: { x: 300, y: 250 }, size: { width: 150, height: 80 } },
    { id: 'idea-3', content: 'Marketplace de productos ecológicos', position: { x: 500, y: 100 }, size: { width: 150, height: 80 } },
  ]);

  // --- DATOS DELIVERY METRICS ---
  deliveryMetrics = signal<DeliveryMetrics>({
    leadTime: { value: 14, trend: 'down' },
    cycleTime: { value: 5, trend: 'stable' },
    releaseFrequency: { value: 'Quincenal', trend: 'up' },
    changeFailureRate: { value: 8, trend: 'down' },
  });

  // --- DATOS WORKLOAD ---
  workload = signal<WorkloadMember[]>([
      { name: 'Ana', avatar: 'avatar1.png', tasks: 5, capacity: 8 },
      { name: 'Carlos', avatar: 'avatar2.png', tasks: 8, capacity: 8 },
      { name: 'Laura', avatar: 'avatar3.png', tasks: 6, capacity: 10 },
      { name: 'Pedro', avatar: 'avatar4.png', tasks: 4, capacity: 8 },
  ]);

  constructor() { }
}
