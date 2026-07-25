import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChapterStats } from './chapter-stats';

describe('ChapterStats', () => {
  let component: ChapterStats;
  let fixture: ComponentFixture<ChapterStats>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChapterStats],
    }).compileComponents();

    fixture = TestBed.createComponent(ChapterStats);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
