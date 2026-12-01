import { Component } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Game } from '../../shared/models/game.model';
import { GenreFilterPipe } from '../../shared/pipes/genre-filter.pipe';

@Component({
  imports: [RouterLink, DecimalPipe, GenreFilterPipe],
  selector: 'cplay-catalog-page',
  styleUrl: './catalog-page.scss',
  templateUrl: './catalog-page.html',
})
export class CatalogPage {
  selectedGenre = 'all';

  games: Game[] = [
    new Game('Stardew Valley', 'sim', 'Симулятор', 399, 'images/stardew.jpg', 'Уютная ферма'),
    new Game('The Sims 4', 'sim', 'Симулятор', 999, 'images/sims4.jpg', 'Симулятор жизни'),
    new Game('Coffee Talk', 'sim', 'Симулятор', 349, 'images/coffeetalk.jpg', 'Симулятор бариста'),
    new Game('Slime Rancher', 'sim', 'Симулятор', 449, 'images/slime.jpg', 'Ферма слаймов'),
    new Game(
      'Spiritfarer',
      'adventure',
      'Приключение',
      549,
      'images/spiritfarer.jpg',
      'Приключение по морю',
    ),
    new Game(
      'A Short Hike',
      'adventure',
      'Приключение',
      249,
      'images/shorthike.jpg',
      'Прогулка в горах',
    ),
    new Game(
      'It Takes Two',
      'adventure',
      'Приключение',
      599,
      'images/ittakestwo.jpg',
      'Кооператив на двоих',
    ),
    new Game('Unpacking', 'puzzle', 'Головоломка', 299, 'images/unpacking.jpg', 'Распаковка вещей'),
    new Game(
      'Portal 2',
      'puzzle',
      'Головоломка',
      199,
      'images/portal2.jpg',
      'Головоломка с порталами',
    ),
  ];

  setGenre(genre: string): void {
    this.selectedGenre = genre;
  }
}
