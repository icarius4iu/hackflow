
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-kanban-header',
  imports: [CommonModule],
  templateUrl: './kanban-header.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class KanbanHeaderComponent {}
