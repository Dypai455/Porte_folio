import { Component, EventEmitter, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChapterVisible } from '../../directives/chapter-visible';

interface Stat {
  label: string;
  value: number;
}

@Component({
  selector: 'app-chapter-hobbies',
  imports: [CommonModule, ChapterVisible],
  templateUrl: './chapter-hobbies.html',
  styleUrl: './chapter-hobbies.css',
})
export class ChapterHobbies {
   @Output() enter = new EventEmitter<{ id: number; label: string }>();

  /** true dès que le chapitre est entré une première fois → déclenche l'animation des jauges */
  revealed = signal(false);

  stats: Stat[] = [
    { label: 'CURIOSITÉ', value: 95 },
    { label: 'LOGIQUE', value: 88 },
    { label: 'CRÉATIVITÉ', value: 82 },
    { label: 'PERSÉVÉRANCE', value: 90 },
    { label: "ENVIE D'APPRENDRE", value: 100 },
  ];

  onEnter(evt: { id: number; label: string }): void {
    this.revealed.set(true);
    this.enter.emit(evt);
  }
}
