import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
    selector: 'app-quick-actions',
    templateUrl: './quick-actions.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuickActionsComponent { }
