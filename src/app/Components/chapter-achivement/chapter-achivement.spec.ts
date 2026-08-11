import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChapterAchivement } from './chapter-achivement';

describe('ChapterAchivement', () => {
  let component: ChapterAchivement;
  let fixture: ComponentFixture<ChapterAchivement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChapterAchivement],
    }).compileComponents();

    fixture = TestBed.createComponent(ChapterAchivement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
