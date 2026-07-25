import { Injectable, signal } from '@angular/core';

/**
 * Suit la progression du scroll sur toute la page (0 à 100).
 * Utilisé par la HUD bar pour afficher la jauge d'XP.
 */
@Injectable({ providedIn: 'root' })
export class ScrollProgressService {
  /** Pourcentage de scroll global, de 0 à 100 */
  readonly progress = signal(0);

  constructor() {
    window.addEventListener('scroll', () => this.updateProgress(), { passive: true });
    this.updateProgress();
  }

  private updateProgress(): void {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    this.progress.set(pct);
  }
}
