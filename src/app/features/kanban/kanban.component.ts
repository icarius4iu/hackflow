import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
    selector: 'app-kanban',
    templateUrl: './kanban.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class KanbanComponent { }
