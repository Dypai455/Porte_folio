import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HubBar } from './Components/hub-bar/hub-bar';
import { ChapterStats } from './Components/chapter-stats/chapter-stats';
import { ChapterTitle } from './Components/chapter-title/chapter-title';
import { ChapterCompetences } from './Components/chapter-competences/chapter-competences';
import { ChapterAchivement } from './Components/chapter-achivement/chapter-achivement';
import { TechStack } from './Components/tech-stack/tech-stack';
import { ChapterEnd } from './Components/chapter-end/chapter-end';
import {LecteurMusique} from './Components/lecteur-musique/lecteur-musique';

interface SpaceShip {
  id: number;
  top: string;
  duration: string;
  delay: string;
  scale: number;
  lane: 'left' | 'right';
  color: string;
  fireDelay: string;
}

@Component({
  selector: 'app-root',
  imports: [HubBar, ChapterStats, ChapterTitle, ChapterCompetences, ChapterAchivement, TechStack, ChapterEnd, LecteurMusique],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  currentChapter = 0;
  currentLabel = 'NOUVELLE PARTIE';

  readonly spaceShips: SpaceShip[] = [
    { id: 1, top: '10vh', duration: '24s', delay: '-4s', scale: 0.9, lane: 'left', color: '#41a6f6', fireDelay: '-1.2s' },
    { id: 2, top: '22vh', duration: '19s', delay: '-9s', scale: 0.72, lane: 'right', color: '#ef7d57', fireDelay: '-2.6s' },
    { id: 3, top: '34vh', duration: '27s', delay: '-12s', scale: 1, lane: 'left', color: '#38b764', fireDelay: '-0.8s' },
    { id: 4, top: '48vh', duration: '21s', delay: '-6s', scale: 0.84, lane: 'right', color: '#ffcd75', fireDelay: '-1.9s' },
    { id: 5, top: '62vh', duration: '25s', delay: '-15s', scale: 0.95, lane: 'left', color: '#41a6f6', fireDelay: '-3s' },
    { id: 6, top: '76vh', duration: '20s', delay: '-11s', scale: 0.78, lane: 'right', color: '#ef7d57', fireDelay: '-1.4s' },
  ];

  onChapterEnter(evt: { id: number; label: string }): void {
    this.currentChapter = evt.id;
    this.currentLabel = evt.label;
  }
}
