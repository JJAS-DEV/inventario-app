import { TestBed } from '@angular/core/testing';

import { SalidasServicesService } from './salidas-services.service';

describe('SalidasServicesService', () => {
  let service: SalidasServicesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SalidasServicesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
