import { Directive, ElementRef, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';

@Directive({
  selector: '[appChapterVisible]',
})
export class ChapterVisible implements OnInit, OnDestroy {
  @Input() chapterId!: number;
  @Input() chapterLabel = '';
  @Input() chapterThreshold = 0.5;
  @Output() chapterEnter = new EventEmitter<{ id: number; label: string }>();

  private observer?: IntersectionObserver;

  constructor(private el: ElementRef<HTMLElement>) {}

  ngOnInit(): void {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.chapterEnter.emit({ id: this.chapterId, label: this.chapterLabel });
          }
        });
      },
      { threshold: this.chapterThreshold }
    );
    this.observer.observe(this.el.nativeElement);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}