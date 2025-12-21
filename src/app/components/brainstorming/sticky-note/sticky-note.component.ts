import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sticky-note',
  imports: [CommonModule],
  templateUrl: './sticky-note.component.html',
  styleUrls: ['./sticky-note.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StickyNoteComponent {
  authorName = input.required<string>();
  authorAvatar = input.required<string>();
  content = input.required<string>();
  tags = input.required<string[]>();
  votes = input.required<number[]>();

  tagColors: { [key: string]: string } = {
    'Critical Bug': 'bg-rose-500/10 text-rose-400 border border-rose-500/20',
    'Auth': 'bg-slate-700 text-slate-300',
    'Feature': 'bg-primary/20 text-primary border border-primary/30',
    'AI/ML': 'bg-purple-500/10 text-purple-400 border border-purple-500/20',
    'Idea': 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
  };
}
