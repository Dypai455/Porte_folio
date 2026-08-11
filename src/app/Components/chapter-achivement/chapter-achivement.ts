import { AfterViewInit, Component, ElementRef, EventEmitter, OnDestroy, Output, ViewChild, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChapterVisible } from '../../directives/chapter-visible';


interface achievement {
  title: string;
  detail: string;
  description: string;
  revealAt: number;
}

@Component({
  selector: 'app-chapter-achivement',
  imports: [CommonModule, ChapterVisible],
  templateUrl: './chapter-achivement.html',
  styleUrl: './chapter-achivement.css',
})
export class ChapterAchivement implements AfterViewInit, OnDestroy {
  @Output() enter = new EventEmitter<{ id: number; label: string }>();
  @ViewChild('scrollContainer', { static: true }) scrollContainerRef!: ElementRef<HTMLElement>;

  readonly progress = signal(0);
  readonly revealed = signal(false);

  readonly achievements: achievement[] = [
    {
      title: 'Développement web',
      detail: 'Création de sites web de placement pour petits métiers',
      description:
        'J’ai acquis des compétences solides en développement web, en utilisant des technologies modernes pour créer des expériences utilisateur engageantes et performantes.',
      revealAt: 0.1,
    },
    {
      title: 'API REST' ,
      detail: 'Conception d\'une API REST et d\'une application web complète pour une banque en guinée',
      description:
        'Je suis capable de concevoir des interfaces utilisateur qui sont à la fois esthétiques et fonctionnelles, en mettant l’accent sur l’expérience utilisateur.',
      revealAt: 0.3,
    },
    {
      title: 'Ce portfolio',
      detail: 'Création de ce portfolio pour présenter mes compétences et réalisations',
      description:
        'J’ai développé des compétences en gestion de projet, en assurant la planification, la coordination et le suivi des différentes étapes pour garantir le succès des projets.',
      revealAt: 0.5,
    },
  ];

  private animationFrameId: number | null = null;
  private animationStarted = false;
  private readonly onScroll = (): void => this.scheduleRender();
  private readonly onResize = (): void => this.scheduleRender();

  ngAfterViewInit(): void {
    window.addEventListener('scroll', this.onScroll, { passive: true });
    window.addEventListener('resize', this.onResize);
    this.scheduleRender();
  }

  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('resize', this.onResize);

    if (this.animationFrameId !== null) {
      window.cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
  }

  onEnter(evt: { id: number; label: string }): void {
    this.enter.emit(evt);
  }

  get visibleAchievements(): achievement[] {
    const count = Math.min(this.achievements.length, Math.max(1, Math.floor(this.progress() * (this.achievements.length - 1)) + 1));
    return this.achievements.slice(0, count);
  }

  animationProgress(revealAt: number, width = 0.18): number {
    const start = Math.max(0, revealAt - width / 2);
    const end = revealAt + width / 2;

    return this.mapProgress(start, end);
  }

  opacityFor(revealAt: number, width = 0.18): number {
    return 0.08 + this.animationProgress(revealAt, width) * 0.92;
  }

  translateFor(revealAt: number, offset = 20, width = 0.18): string {
    const eased = this.animationProgress(revealAt, width);
    const translateY = Math.round((1 - eased) * offset);
    const scale = 0.94 + eased * 0.06;

    return `translateY(${translateY}px) scale(${scale})`;
  }

  arcadeDelay(index: number): string {
    return `${index * 120}ms`;
  }

  private scheduleRender(): void {
    if (this.animationFrameId !== null) {
      return;
    }

    this.animationFrameId = window.requestAnimationFrame(() => {
      this.animationFrameId = null;
      this.progress.set(this.getScrollProgress());

      if (!this.animationStarted && this.progress() > 0) {
        this.animationStarted = true;
        this.revealed.set(true);
      }
    });
  }

  private getScrollProgress(): number {
    const containerRect = this.scrollContainerRef.nativeElement.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const activationLine = viewportHeight * 0.72;

    if (containerRect.top > activationLine) {
      return 0;
    }

    const travelDistance = Math.max(1, containerRect.height - activationLine);
    const traveled = Math.min(travelDistance, activationLine - containerRect.top);

    return Math.min(1, Math.max(0, traveled / travelDistance));
  }

  private mapProgress(start: number, end: number): number {
    const current = this.progress();

    if (current <= start) {
      return 0;
    }

    if (current >= end) {
      return 1;
    }

    return (current - start) / Math.max(0.0001, end - start);
  }
}
