import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChapterTitle } from './chapter-title';

describe('ChapterTitle', () => {
  let component: ChapterTitle;
  let fixture: ComponentFixture<ChapterTitle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChapterTitle],
    }).compileComponents();

    fixture = TestBed.createComponent(ChapterTitle);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
