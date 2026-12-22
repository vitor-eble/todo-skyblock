import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlayerSearchComponent } from './player-search';

describe('PlayerSearchComponent', () => {
  let component: PlayerSearchComponent;
  let fixture: ComponentFixture<PlayerSearchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PlayerSearchComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PlayerSearchComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
