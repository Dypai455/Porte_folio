import { AfterViewInit, Component, ElementRef, EventEmitter, OnDestroy, Output, ViewChild, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChapterVisible } from '../../directives/chapter-visible';

interface LeafCompetence {
  title: string;
  detail: string;
  revealAt: number;
}

interface BranchCompetence {
  title: string;
  detail: string;
  leaves: LeafCompetence[];
}

@Component({
  selector: 'app-chapter-competences',
  imports: [CommonModule, ChapterVisible],
  templateUrl: './chapter-competences.html',
  styleUrl: './chapter-competences.css',
})
export class ChapterCompetences implements AfterViewInit, OnDestroy {
  @Output() enter = new EventEmitter<{ id: number; label: string }>();
  @ViewChild('scrollContainer', { static: true }) scrollContainerRef!: ElementRef<HTMLElement>;

  readonly progress = signal(0);

  readonly rootRevealAt = 0.06;
  readonly branchRevealAt = 0.22;

  readonly branches: BranchCompetence[] = [
    {
      title: 'Programmation',
      detail: 'Créer, structurer et corriger du code en gardant une logique claire et lisible.',
      leaves: [
        {
          title: 'Programmation web',
          detail: 'Interfaces web, intégration, composants et mise en page responsive.',
          revealAt: 0.42,
        },
        {
          title: 'Programmation d’application mobile',
          detail: 'Concevoir des expériences mobiles fluides et adaptées aux usages nomades.',
          revealAt: 0.58,
        },
      ],
    },
    {
      title: 'Réseau',
      detail: 'Comprendre la circulation des données et sécuriser les échanges entre systèmes.',
      leaves: [
        {
          title: 'Mise en place d’une architecture réseau',
          detail: 'Organiser les services, les flux et les rôles de chaque équipement.',
          revealAt: 0.74,
        },
        {
          title: 'Configuration d’équipement réseau',
          detail: 'Régler les switchs, routeurs et paramètres de connectivité essentiels.',
          revealAt: 0.88,
        },
      ],
    },
  ];

  private animationFrameId: number | null = null;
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

  private scheduleRender(): void {
    if (this.animationFrameId !== null) {
      return;
    }

    this.animationFrameId = window.requestAnimationFrame(() => {
      this.animationFrameId = null;
      this.progress.set(this.getScrollProgress());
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
