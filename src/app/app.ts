import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './shared/components/navbar/navbar';
import { Hero } from './features/home/presentation/components/hero/hero';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Hero, Navbar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('dev-portfolio');
}
