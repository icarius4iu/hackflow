
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StickyNoteComponent } from '../sticky-note/sticky-note.component';

@Component({
  selector: 'app-brainstorming-canvas',
  imports: [CommonModule, StickyNoteComponent],
  templateUrl: './brainstorming-canvas.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BrainstormingCanvasComponent {}
