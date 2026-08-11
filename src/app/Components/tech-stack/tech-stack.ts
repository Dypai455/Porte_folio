import { ChangeDetectionStrategy, Component, output } from '@angular/core';
import { ChapterVisible } from '../../directives/chapter-visible';

interface TechGroup {
  kicker: string;
  title: string;
  detail: string;
  technologies: string[];
}

@Component({
  selector: 'app-tech-stack',
  imports: [ ChapterVisible],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './tech-stack.html',
  styleUrl: './tech-stack.css',
})
export class TechStack {
  readonly enter = output<{ id: number; label: string }>();

  readonly techGroups: TechGroup[] = [
    {
      kicker: '01',
      title: 'Front-end',
      detail: "Ce que j'utilise pour construire les interfaces utilisateur",
      technologies: ['HTML', 'CSS', 'Angular', 'TypeScript'],
    },
    {
      kicker: '02',
      title: 'Back-end',
      detail: "Services et logique serveur",
      technologies: ['Go lang', 'Node.js'],
    },
    {
      kicker: '03',
      title: 'IDE',
      detail: "Environnement de développement principal",
      technologies: ['VS Code'],
    },
  ];

  cardDelay(index: number): string {
    return `${index * 140}ms`;
  }
}
