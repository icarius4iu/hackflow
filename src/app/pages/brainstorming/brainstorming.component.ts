import { ChangeDetectionStrategy, Component } from '@angular/core';
import { BrainstormingHeaderComponent } from '../../components/brainstorming/brainstorming-header.component';
import { BrainstormingSidebarComponent } from '../../components/brainstorming/brainstorming-sidebar.component';
import { BrainstormingCanvasComponent } from '../../components/brainstorming/brainstorming-canvas.component';
import { BrainstormingToolbarComponent } from '../../components/brainstorming/brainstorming-toolbar.component';

@Component({
  selector: 'app-brainstorming',
  templateUrl: './brainstorming.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    BrainstormingHeaderComponent,
    BrainstormingSidebarComponent,
    BrainstormingCanvasComponent,
    BrainstormingToolbarComponent
  ],
})
export class BrainstormingComponent {}
