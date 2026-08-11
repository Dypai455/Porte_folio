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

  it('should open and close the competence modal from a node click', () => {
    fixture.detectChanges();

    const rootButton = fixture.nativeElement.querySelector('.tree-root') as HTMLButtonElement;
    rootButton.click();
    fixture.detectChanges();

    const modalTitle = fixture.nativeElement.querySelector('.competence-modal-title') as HTMLElement;
    expect(modalTitle.textContent?.trim()).toBe(component.rootNode.title);

    const closeButton = fixture.nativeElement.querySelector('.competence-modal-close') as HTMLButtonElement;
    closeButton.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.competence-modal-backdrop')).toBeNull();
  });
});
