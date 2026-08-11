import { ChangeDetectionStrategy, Component, inject, output, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ChapterVisible } from '../../directives/chapter-visible';

interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

@Component({
  selector: 'app-chapter-end',
  imports: [ReactiveFormsModule, ChapterVisible],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './chapter-end.html',
  styleUrl: './chapter-end.css',
})
export class ChapterEnd {
  private readonly formBuilder = inject(NonNullableFormBuilder);

  readonly enter = output<{ id: number; label: string }>();
  readonly feedback = signal('');

  readonly contactEmail = 'votre.email@exemple.com';

  readonly contactForm = this.formBuilder.group({
    name: this.formBuilder.control('', [Validators.required, Validators.minLength(2)]),
    email: this.formBuilder.control('', [Validators.required, Validators.email]),
    subject: this.formBuilder.control('', [Validators.required, Validators.minLength(3)]),
    message: this.formBuilder.control('', [Validators.required, Validators.minLength(12)]),
  });

  readonly contactHighlights = [
    'Nom et email requis pour que je puisse te repondre.',
    'Sujet et message requis pour que je comprenne ta demande.',
    'Tous les champs sont obligatoires pour envoyer le message.',
  ];

  submitContact(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      this.feedback.set('Remplis les champs obligatoires avant d\'envoyer le message.');
      return;
    }

    const payload = this.contactForm.getRawValue();
    this.openMailClient(payload);
    this.feedback.set('Ton client mail va s\'ouvrir avec le message pre-rempli.');
  }

  private openMailClient(payload: ContactPayload): void {
    const subject = encodeURIComponent(payload.subject || 'Contact depuis le portfolio');
    const body = encodeURIComponent(
      `Nom: ${payload.name}\nEmail: ${payload.email}\n\nMessage:\n${payload.message}`
    );

    window.location.href = `mailto:${this.contactEmail}?subject=${subject}&body=${body}`;
  }

}
