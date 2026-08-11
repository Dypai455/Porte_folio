import { ChangeDetectionStrategy, Component, ElementRef, OnDestroy, OnInit, ViewChild, computed, signal } from '@angular/core';

@Component({
  selector: 'app-lecteur-musique',
  imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './lecteur-musique.html',
  styleUrl: './lecteur-musique.css',
})
export class LecteurMusique implements OnInit, OnDestroy {
  @ViewChild('audioPlayer', { static: true }) audioPlayerRef!: ElementRef<HTMLAudioElement>;

  readonly isCollapsed = signal(true);
  readonly isMuted = signal(false);
  readonly isPlaying = signal(false);
  readonly isPinnedOpen = signal(true);
  readonly trackStatus = signal('CHARGEMENT DU MORCEAU LOCAL');
  readonly trackSrc = '/audio/portfolio-track.mp3';
  readonly trackName = 'portfolio-track.mp3';
  readonly hasTrack = computed(() => this.trackStatus() !== 'FICHIER INTROUVABLE');

  readonly playerState = computed(() => {
    if (this.isMuted()) {
      return 'MUSIC OFF';
    }

    if (!this.hasTrack()) {
      return 'MISSING';
    }

    return this.isPlaying() ? 'ON AIR' : 'STANDBY';
  });

  private readonly storageKey = 'portfolio-music-muted';
  private scrollFrameId: number | null = null;
  private readonly onScroll = (): void => this.scheduleScrollStateUpdate();
  private readonly onPointerUnlock = (): void => this.tryStartPlayback();
  private readonly onWheelUnlock = (): void => this.tryStartPlayback();
  private readonly onKeyUnlock = (): void => this.tryStartPlayback();

  ngOnInit(): void {
    this.isMuted.set(window.localStorage.getItem(this.storageKey) === 'true');

    window.addEventListener('scroll', this.onScroll, { passive: true });
    window.addEventListener('resize', this.onScroll, { passive: true });
    window.addEventListener('pointerdown', this.onPointerUnlock, { passive: true });
    window.addEventListener('wheel', this.onWheelUnlock, { passive: true });
    window.addEventListener('keydown', this.onKeyUnlock);

    const audioPlayer = this.audioPlayerRef.nativeElement;
    audioPlayer.src = this.trackSrc;
    audioPlayer.loop = true;
    audioPlayer.load();

    if (!this.isMuted()) {
      this.tryStartPlayback();
    }
  }

  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('resize', this.onScroll);
    window.removeEventListener('pointerdown', this.onPointerUnlock);
    window.removeEventListener('wheel', this.onWheelUnlock);
    window.removeEventListener('keydown', this.onKeyUnlock);

    if (this.scrollFrameId !== null) {
      window.cancelAnimationFrame(this.scrollFrameId);
      this.scrollFrameId = null;
    }

    const audioPlayer = this.audioPlayerRef?.nativeElement;
    audioPlayer?.pause();
    audioPlayer?.removeAttribute('src');
    audioPlayer?.load();
  }

  toggleMuted(): void {
    const nextMuted = !this.isMuted();
    this.isMuted.set(nextMuted);
    window.localStorage.setItem(this.storageKey, String(nextMuted));

    const audioPlayer = this.audioPlayerRef.nativeElement;

    if (nextMuted) {
      audioPlayer.pause();
      this.isPlaying.set(false);
      return;
    }

    this.tryStartPlayback();
  }

  restartTrack(): void {
    const audioPlayer = this.audioPlayerRef.nativeElement;
    audioPlayer.currentTime = 0;

    if (!this.isMuted()) {
      this.tryStartPlayback();
    }
  }

  onAudioPlay(): void {
    this.isPlaying.set(true);
  }

  onAudioPause(): void {
    this.isPlaying.set(false);
  }

  onAudioLoaded(): void {
    this.trackStatus.set('MORCEAU LOCAL CHARGE');

    if (!this.isMuted()) {
      this.tryStartPlayback();
    }
  }

  onAudioError(): void {
    this.trackStatus.set('FICHIER INTROUVABLE');
    this.isPlaying.set(false);
  }

  private scheduleScrollStateUpdate(): void {
    if (this.scrollFrameId !== null) {
      return;
    }

    this.scrollFrameId = window.requestAnimationFrame(() => {
      this.scrollFrameId = null;
    });
  }



  private tryStartPlayback(): void {
    if (this.isMuted() || !this.hasTrack()) {
      return;
    }

    const audioPlayer = this.audioPlayerRef.nativeElement;

    void audioPlayer.play()
      .then(() => {
        this.isPlaying.set(true);
      })
      .catch(() => {
        this.isPlaying.set(false);
      });
  }
}
