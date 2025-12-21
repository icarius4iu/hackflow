import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
    selector: 'app-brainstorming',
    templateUrl: './brainstorming.component.html',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BrainstormingComponent { }
