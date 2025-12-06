import { TestBed } from '@angular/core/testing';

import { CourService } from './cours-service';

describe('CourService', () => {
  let service: CourService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CourService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
