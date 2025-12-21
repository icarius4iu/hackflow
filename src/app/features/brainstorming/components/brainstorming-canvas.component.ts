
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-brainstorming-canvas',
  imports: [CommonModule],
  templateUrl: './brainstorming-canvas.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BrainstormingCanvasComponent {}
