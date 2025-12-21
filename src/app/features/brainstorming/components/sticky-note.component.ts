
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sticky-note',
  imports: [CommonModule],
  templateUrl: './sticky-note.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StickyNoteComponent {}
