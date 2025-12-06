import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CoursAdd } from './cours-add';

describe('CoursAdd', () => {
  let component: CoursAdd;
  let fixture: ComponentFixture<CoursAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CoursAdd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CoursAdd);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
