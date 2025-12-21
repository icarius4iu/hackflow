
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { KanbanColumn } from '../../../services/data.service';
import { KanbanCardComponent } from '../kanban-card/kanban-card.component';

@Component({
  selector: 'app-kanban-column',
  imports: [CommonModule, KanbanCardComponent],
  templateUrl: './kanban-column.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class KanbanColumnComponent {
  public column = input.required<KanbanColumn>();
}
