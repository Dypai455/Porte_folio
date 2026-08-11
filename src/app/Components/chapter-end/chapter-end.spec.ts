import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChapterEnd } from './chapter-end';

describe('ChapterEnd', () => {
  let component: ChapterEnd;
  let fixture: ComponentFixture<ChapterEnd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChapterEnd],
    }).compileComponents();

    fixture = TestBed.createComponent(ChapterEnd);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
