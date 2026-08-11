import { AfterViewInit, Component, ElementRef, EventEmitter, OnDestroy, Output, ViewChild, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChapterVisible } from '../../directives/chapter-visible';

interface Stat {
  label: string;
  value: number;
}

interface HobbyInfo {
  key: string;
  title: string;
  description: string;
  iconPath: string;
}



@Component({
  selector: 'app-chapter-stats',
  imports: [CommonModule, ChapterVisible],
  templateUrl: './chapter-stats.html',
  styleUrl: './chapter-stats.css',
})
export class ChapterStats implements AfterViewInit, OnDestroy {
  @Output() enter = new EventEmitter<{ id: number; label: string }>();
  @ViewChild('scrollContainer', { static: true }) scrollContainerRef!: ElementRef<HTMLElement>;
  @ViewChild('stageCanvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;

  /** true dès que le chapitre est entré une première fois → déclenche l'animation des jauges */
  revealed = signal(false);
  selectedHobby = signal<HobbyInfo | null>(null);
  visibleHobbyCount = signal(1);

  private readonly frameCount = 17;
  private readonly frames = Array.from({ length: this.frameCount }, (_, index) => this.createFrame(index + 1));
  private readonly onScroll = (): void => this.scheduleRender();
  private readonly onResize = (): void => {
    this.resizeCanvas();
    this.scheduleRender();
  };
  private animationFrameId: number | null = null;
  private canvasContext: CanvasRenderingContext2D | null = null;
  private animationStarted = false;

  stats: Stat[] = [
    { label: 'CURIOSITÉ', value: 95 },
    { label: 'LOGIQUE', value: 88 },
    { label: 'CRÉATIVITÉ', value: 82 },
    { label: 'PERSÉVÉRANCE', value: 90 },
    { label: "ENVIE D'APPRENDRE", value: 100 },
  ];

  readonly hobbies: HobbyInfo[] = [
    {
      key: 'musique',
      title: 'Musique',
      description: "La musique m’aide à garder le rythme et à trouver des idées quand je travaille sur une interface, projet créatif ou quand je joue a des jeux vidéos. j'ecoute tout type de musique je n'ai pas forcement de préférence mais j'ai une grande attirance pour la pop americaine",
      iconPath: 'M4 3h16v2H4zm0 12h6v2H4zM2 5h2v10H2zm18 0h2v8h-2zM5 9h2v2H5zm3-2h2v6H8zm6 0h2v4h-2zm-3 2h2v3h-2zm5 4h2v2h-2zm0 8h2v2h-2zm-4-4h2v2h-2zm8 0h2v2h-2zm-6-2h2v2h-2zm4 0h2v2h-2zm0 4h2v2h-2zm-4 0h2v2h-2z',
    },
    {
      key: 'dessin',
      title: 'Dessin',
      description: "Le dessin me permet de m'évadé de penser a moi pour un moment et d'exprimer avec des images ce que je ressens. j'aime bien dessiner des paysages et des personnages de manga.",
      iconPath: 'M10 22H8v-2h2v2Zm8 0h-2v-2h2v2ZM4 18h2v2H2v-4h2v2Zm12 2h-2v-2h2v2Zm4 0h-2v-2h2v2ZM8 18H6v-2h2v2Zm6 0h-2v-2h2v2Zm8 0h-2v-2h2v2ZM6 16H4v-2h2v2Zm4 0H8v-2h2v2Zm6 0h-2v-2h2v2Zm4 0h-2v-2h2v2ZM8 14H6v-2h2v2Zm4 0h-2v-2h2v2Zm6 0h-2v-2h2v2Zm-8-2H8v-2h2v2Zm4 0h-2v-2h2v2Zm8 0h-2v-2h2v2Zm-10-2h-2V8h2v2Zm8-4h-2v2h-2v2h-2V8h-2V6h2V4h2V2h4v4ZM6 8H4V6h2v2ZM4 6H2V4h2v2Zm4 0H6V4h2v2ZM6 4H4V2h2v2Z',
    },
    {
      key: 'cuisine',
      title: 'Cuisine',
      description: "Mon amour pour la cuisine elle viens de mon amour pour la nourriture de de mon envie en général de faire plaisir au gens que j'aime. Faire de petits plats et voir la reaction des gens est l'une des choses que j'aime le plus dans la vie.",
      iconPath: 'M18 19h-6v-2h6v2ZM4 9h2v2H4v2h2v2H4v2H2V7h2v2Zm8 8h-2v-2h2v2Zm8 0h-2v-2h2v2Zm-10-2H8v-2h2v2Zm12 0h-2V9h2v6ZM8 13H6v-2h2v2Zm9-1h-2v-2h2v2Zm-7-1H8V9h2v2Zm2-2h-2V7h2v2Zm8 0h-2V7h2v2Zm-2-2h-6V5h6v2Z',
    },
    {
      key: 'jeux vidéo',
      title: 'Jeux vidéo',
      description: "Les jeux vidéos pour moi representent une grande partie de mon enfance et de ma personnalité. Ma perseverance et ma curiosité viennent en grande partie de mon amour pour les jeux et du temps que j'y ai passé. Les jeux vidéos sont pour ainsi dire une grande partie de ma vie et de ce que je suis aujourd'hui. ",
      iconPath: 'M20 20H4v-2h16v2ZM4 18H2V6h2v12Zm18 0h-2V6h2v12Zm-12-7h2v2h-2v2H8v-2H6v-2h2V9h2v2Zm8 4h-2v-2h2v2Zm-2-4h-2V9h2v2Zm4-5H4V4h16v2Z',
    },
  ];

  constructor() {
    void Promise.all(this.frames.map((frame) => this.waitForFrame(frame))).then(() => this.scheduleRender());
  }

  ngAfterViewInit(): void {
    this.canvasContext = this.canvasRef.nativeElement.getContext('2d');
    this.resizeCanvas();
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
    this.revealed.set(true);
    this.enter.emit(evt);
  }

  openHobby(key: string): void {
    this.selectedHobby.set(this.hobbies.find((hobby) => hobby.key === key) ?? null);
  }

  closeHobby(): void {
    this.selectedHobby.set(null);
  }

  private createFrame(index: number): HTMLImageElement {
    const image = new Image();
    image.src = `/Picture/${String(index).padStart(3, '0')}.png`;
    return image;
  }

  private waitForFrame(image: HTMLImageElement): Promise<void> {
    if (image.complete && image.naturalWidth > 0) {
      return Promise.resolve();
    }

    return new Promise((resolve) => {
      image.onload = () => resolve();
      image.onerror = () => resolve();
    });
  }

  private scheduleRender(): void {
    if (this.animationFrameId !== null) {
      return;
    }

    this.animationFrameId = window.requestAnimationFrame(() => {
      this.animationFrameId = null;
      this.renderFrame();
    });
  }

  private renderFrame(): void {
    if (!this.canvasContext || this.frames.length === 0) {
      return;
    }

    const progress = this.getScrollProgress();

    if (progress === null) {
      this.visibleHobbyCount.set(1);
      this.clearCanvas();
      return;
    }

    if (!this.animationStarted) {
      this.animationStarted = true;
      this.revealed.set(true);
    }

    const hobbyCount = Math.min(this.hobbies.length, Math.max(1, Math.floor(progress * (this.hobbies.length - 1)) + 1));
    this.visibleHobbyCount.set(hobbyCount);

    const index = Math.min(this.frames.length - 1, Math.max(0, Math.round(progress * (this.frames.length - 1))));
    const image = this.frames[index];

    if (!image.complete || image.naturalWidth === 0) {
      return;
    }

    const canvas = this.canvasContext.canvas;
    this.canvasContext.clearRect(0, 0, canvas.width, canvas.height);
    this.canvasContext.fillStyle = '#0c1226fc';
    this.canvasContext.fillRect(0, 0, canvas.width, canvas.height);

    const sourceAspectRatio = image.naturalWidth / image.naturalHeight;
    const targetAspectRatio = canvas.width / canvas.height;
    let drawWidth = canvas.width;
    let drawHeight = canvas.height;
    let offsetX = 0;
    let offsetY = 0;

    if (sourceAspectRatio > targetAspectRatio) {
      drawHeight = canvas.height;
      drawWidth = drawHeight * sourceAspectRatio;
      offsetX = (canvas.width - drawWidth) / 2;
    } else {
      drawWidth = canvas.width;
      drawHeight = drawWidth / sourceAspectRatio;
      offsetY = (canvas.height - drawHeight) / 2;
    }

    this.canvasContext.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);
  }

  private getScrollProgress(): number | null {
    const containerRect = this.scrollContainerRef.nativeElement.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const activationLine = viewportHeight / 2;

    if (containerRect.top > activationLine) {
      return null;
    }

    const travelDistance = Math.max(1, containerRect.height - activationLine);
    const traveled = Math.min(travelDistance, activationLine - containerRect.top);
    return Math.min(1, Math.max(0, traveled / travelDistance));
  }

  get visibleHobbies(): HobbyInfo[] {
    return this.hobbies.slice(0, this.visibleHobbyCount());
  }

  private clearCanvas(): void {
    const canvasContext = this.canvasContext;

    if (!canvasContext) {
      return;
    }

    const canvas = canvasContext.canvas;
    canvasContext.clearRect(0, 0, canvas.width, canvas.height);
    canvasContext.fillStyle = '#0c1226fc';
    canvasContext.fillRect(0, 0, canvas.width, canvas.height);
  }

  private resizeCanvas(): void {
    const canvas = this.canvasRef.nativeElement;
    const devicePixelRatio = window.devicePixelRatio || 1;
    const displayWidth = Math.max(1, Math.round(canvas.clientWidth * devicePixelRatio));
    const displayHeight = Math.max(1, Math.round(canvas.clientHeight * devicePixelRatio));

    if (canvas.width === displayWidth && canvas.height === displayHeight) {
      return;
    }

    canvas.width = displayWidth;
    canvas.height = displayHeight;
  }
}
