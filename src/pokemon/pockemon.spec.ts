import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Pockemon } from './pockemon';

describe('Pockemon', () => {
  let component: Pockemon;
  let fixture: ComponentFixture<Pockemon>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pockemon],
    }).compileComponents();

    fixture = TestBed.createComponent(Pockemon);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
