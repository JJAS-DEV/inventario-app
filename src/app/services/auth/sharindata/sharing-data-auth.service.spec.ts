import { TestBed } from '@angular/core/testing';

import { SharingDataAuthService } from './sharing-data-auth.service';

describe('SharingDataAuthService', () => {
  let service: SharingDataAuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SharingDataAuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
