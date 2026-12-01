import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './shared/components/header/header';
import { Footer } from './shared/components/footer/footer';

@Component({
  imports: [RouterOutlet, Header, Footer],
  selector: 'cplay-system',
  styleUrl: './system.scss',
  templateUrl: './system.html',
})
export class System {}
