import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BrainstormingHeaderComponent } from '../../components/brainstorming/brainstorming-header/brainstorming-header.component';
import { BrainstormingSidebarComponent } from '../../components/brainstorming/brainstorming-sidebar/brainstorming-sidebar.component';
import { BrainstormingCanvasComponent } from '../../components/brainstorming/brainstorming-canvas/brainstorming-canvas.component';
import { BrainstormingToolbarComponent } from '../../components/brainstorming/brainstorming-toolbar/brainstorming-toolbar.component';

@Component({
  selector: 'app-brainstorming',
  standalone: true,
  templateUrl: './brainstorming.component.html',
  styleUrls: ['./brainstorming.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule, // <-- Import CommonModule
    BrainstormingHeaderComponent,
    BrainstormingSidebarComponent,
    BrainstormingCanvasComponent,
    BrainstormingToolbarComponent
  ],
})
export class BrainstormingComponent {}
