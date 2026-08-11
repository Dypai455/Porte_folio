import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LecteurMusique } from './lecteur-musique';

describe('LecteurMusique', () => {
  let component: LecteurMusique;
  let fixture: ComponentFixture<LecteurMusique>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LecteurMusique],
    }).compileComponents();

    fixture = TestBed.createComponent(LecteurMusique);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
