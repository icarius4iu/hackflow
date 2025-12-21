
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-kanban-card',
  imports: [CommonModule],
  templateUrl: './kanban-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class KanbanCardComponent {}
