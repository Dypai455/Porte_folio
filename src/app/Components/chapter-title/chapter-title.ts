import { Component, EventEmitter, Output } from '@angular/core';
import { ChapterVisible } from '../../directives/chapter-visible';

@Component({
  selector: 'app-chapter-title',
  imports: [ChapterVisible],
  templateUrl: './chapter-title.html',
  styleUrl: './chapter-title.css',
})
export class ChapterTitle {
  @Output() enter = new EventEmitter<{ id: number; label: string }>();
}
