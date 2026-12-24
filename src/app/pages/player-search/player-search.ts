import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-player-search',
  standalone: false,
  templateUrl: './player-search.html',
  styleUrl: './player-search.css',
})
export class PlayerSearchComponent {
  faSearch = faSearch;

  constructor(
    private faIconLibrary: FaIconLibrary,
    private router: Router
  ) {
    this.faIconLibrary.addIcons( faSearch);
  }

  searchPlayer() {
    this.router.navigate(['/home']);
  }
}
