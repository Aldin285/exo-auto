import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CourItem } from './cour-item';

describe('CourItem', () => {
  let component: CourItem;
  let fixture: ComponentFixture<CourItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourItem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CourItem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
