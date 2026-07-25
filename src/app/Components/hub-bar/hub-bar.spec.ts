import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HubBar } from './hub-bar';

describe('HubBar', () => {
  let component: HubBar;
  let fixture: ComponentFixture<HubBar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HubBar],
    }).compileComponents();

    fixture = TestBed.createComponent(HubBar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
