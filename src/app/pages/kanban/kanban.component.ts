import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { KanbanHeaderComponent } from '../../components/kanban/kanban-header/kanban-header.component';
import { KanbanBoardHeaderComponent } from '../../components/kanban/kanban-board-header/kanban-board-header.component';
import { KanbanColumnComponent } from '../../components/kanban/kanban-column/kanban-column.component';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-kanban',
  templateUrl: './kanban.component.html',
  styleUrl: './kanban.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    KanbanHeaderComponent,
    KanbanBoardHeaderComponent,
    KanbanColumnComponent,
  ],
})
export class KanbanComponent {
  private dataService = inject(DataService);
  public kanbanData = this.dataService.kanbanData;
}
