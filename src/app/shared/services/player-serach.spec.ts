import { TestBed } from '@angular/core/testing';

import { PlayerSerach } from './player-serach';

describe('PlayerSerach', () => {
  let service: PlayerSerach;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PlayerSerach);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
