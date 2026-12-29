import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import { PlayerSerach } from '../../shared/services/player-serach';

@Component({
  selector: 'app-player-search',
  standalone: false,
  templateUrl: './player-search.html',
  styleUrl: './player-search.css',
})
export class PlayerSearchComponent {
  faSearch = faSearch;
  playerName: string = '';

  constructor(
    private faIconLibrary: FaIconLibrary,
    private router: Router,
    private playerSearchService: PlayerSerach
  ) {
    this.faIconLibrary.addIcons( faSearch);
  }

  searchPlayer() {
    this.router.navigate(['/home']);
    this.playerSearchService.setPlayerName(this.playerName);
  }
}
