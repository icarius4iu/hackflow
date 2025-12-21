import { ChangeDetectionStrategy, Component } from '@angular/core';
import { KanbanHeaderComponent } from '../../components/kanban/kanban-header.component';
import { KanbanBoardHeaderComponent } from '../../components/kanban/kanban-board-header.component';
import { KanbanColumnComponent } from '../../components/kanban/kanban-column.component';
import { KanbanCardComponent } from '../../components/kanban/kanban-card.component';

@Component({
  selector: 'app-kanban',
  templateUrl: './kanban.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    KanbanHeaderComponent,
    KanbanBoardHeaderComponent,
    KanbanColumnComponent,
    KanbanCardComponent,
  ],
})
export class KanbanComponent {}
