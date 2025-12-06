import { TestBed } from '@angular/core/testing';

import { CourApiService } from './cours-api-service';

describe('CourApiService', () => {
  let service: CourApiService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CourApiService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
