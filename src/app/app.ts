import { Component} from '@angular/core';
import { HubBar } from './Components/hub-bar/hub-bar';
import { ChapterStats } from './Components/chapter-stats/chapter-stats';
import { ChapterTitle } from './Components/chapter-title/chapter-title';
import { ChapterCompetences } from './Components/chapter-competences/chapter-competences';

@Component({
  selector: 'app-root',
  imports: [HubBar, ChapterStats, ChapterTitle, ChapterCompetences],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  currentChapter = 0;
  currentLabel = 'NOUVELLE PARTIE';

  onChapterEnter(evt: { id: number; label: string }): void {
    this.currentChapter = evt.id;
    this.currentLabel = evt.label;
  }
}
