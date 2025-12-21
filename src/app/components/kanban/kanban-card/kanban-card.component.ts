
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { KanbanCard } from '../../../services/data.service';

@Component({
  selector: 'app-kanban-card',
  imports: [CommonModule],
  templateUrl: './kanban-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class KanbanCardComponent {
  public card = input.required<KanbanCard>();
}
