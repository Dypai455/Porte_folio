import { Component,EventEmitter,Output } from '@angular/core';
import { ChapterVisible } from '../../directives/chapter-visible';

@Component({
  selector: 'app-chapter-competences',
  imports: [ChapterVisible],
  templateUrl: './chapter-competences.html',
  styleUrl: './chapter-competences.css',
})
export class ChapterCompetences {
  @Output() enter = new EventEmitter();
}
