import { TestBed } from '@angular/core/testing';

import { EmploiDuTempsService } from './emploi-du-temps';

describe('EmploiDuTemps', () => {
  let service: EmploiDuTempsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EmploiDuTempsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
