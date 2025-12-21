
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-kanban-board-header',
  imports: [CommonModule],
  templateUrl: './kanban-board-header.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class KanbanBoardHeaderComponent {}
