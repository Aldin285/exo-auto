import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CourListe } from './cour-liste';

describe('CourListe', () => {
  let component: CourListe;
  let fixture: ComponentFixture<CourListe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourListe]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CourListe);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
