import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChapterCompetences } from './chapter-competences';

describe('ChapterCompetences', () => {
  let component: ChapterCompetences;
  let fixture: ComponentFixture<ChapterCompetences>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChapterCompetences],
    }).compileComponents();

    fixture = TestBed.createComponent(ChapterCompetences);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
