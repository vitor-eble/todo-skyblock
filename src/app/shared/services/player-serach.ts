import { Service } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Service()
export class PlayerSerach {

  private playerName = new BehaviorSubject<string>('');

  playerName$ = this.playerName.asObservable();

  setPlayerName(name: string) {
    this.playerName.next(name);
  }

}
