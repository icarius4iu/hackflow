
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-kanban-column',
  imports: [CommonModule],
  templateUrl: './kanban-column.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class KanbanColumnComponent {}
