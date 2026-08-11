import { AfterViewInit, Component, ElementRef, EventEmitter, OnDestroy, Output, ViewChild, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChapterVisible } from '../../directives/chapter-visible';

interface LeafCompetence {
  title: string;
  detail: string;
  description: string;
  revealAt: number;
}

interface BranchCompetence {
  title: string;
  detail: string;
  description: string;
  leaves: LeafCompetence[];
}

interface RootCompetence {
  title: string;
  detail: string;
  description: string;
}

interface CompetenceNodeDetails {
  title: string;
  detail: string;
  description: string;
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
  readonly selectedNode = signal<CompetenceNodeDetails | null>(null);

  readonly rootRevealAt = 0.06;
  readonly branchRevealAt = 0.22;

  readonly rootNode: RootCompetence = {
    title: 'Maîtrise de l’ordinateur',
    detail: 'Utilisation fluide des outils numériques au quotidien',
    description:
      'Je travaille confortablement avec un environnement informatique complet: gestion de fichiers, navigation, installation d’outils, organisation de projets et adaptation rapide à de nouveaux logiciels.',
  };

  readonly branches: BranchCompetence[] = [
    {
      title: 'Programmation',
      detail: 'Concevoir des solutions logicielles claires et maintenables',
      description:
        'Cette branche représente ma capacité à structurer un projet, comprendre une logique métier et transformer une idée en application fonctionnelle avec une attention particulière à la lisibilité et à la cohérence.',
      leaves: [
        {
          title: 'Programmation web',
          detail: 'Créer des interfaces et des interactions pour le web',
          description:
            'Je développe des interfaces web en cherchant à équilibrer lisibilité, réactivité et expérience utilisateur. J’aime traduire une maquette ou une intention en une page vivante et fiable.',
          revealAt: 0.42,
        },
        {
          title: 'Programmation d’application mobile',
          detail: 'Adapter une logique produit à un usage mobile',
          description:
            'Sur mobile, je m’attache à simplifier les parcours, à garder des interfaces compactes et à préserver une navigation fluide malgré les contraintes d’écran et de contexte d’utilisation.',
          revealAt: 0.58,
        },
      ],
    },
    {
      title: 'Réseau',
      detail: 'Comprendre et organiser les échanges entre équipements',
      description:
        'Cette branche couvre ma compréhension des bases réseau, de la circulation des données et de la manière dont on structure un environnement technique pour qu’il soit exploitable et stable.',
      leaves: [
        {
          title: 'Mise en place d’une architecture réseau',
          detail: 'Poser une structure réseau cohérente',
          description:
            'Je sais raisonner sur la répartition des équipements, la logique des accès et les besoins de communication pour construire une architecture qui répond à un usage précis.',
          revealAt: 0.74,
        },
        {
          title: 'Configuration d’équipement réseau',
          detail: 'Paramétrer les équipements pour un fonctionnement fiable',
          description:
            'Je peux intervenir sur la configuration d’équipements afin d’assurer leur intégration dans un réseau, avec une attention particulière à la cohérence et au diagnostic en cas de problème.',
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

  openNode(node: CompetenceNodeDetails): void {
    this.selectedNode.set(null);
    this.selectedNode.set(node);
  }

  closeNode(): void {
    this.selectedNode.set(null);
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
