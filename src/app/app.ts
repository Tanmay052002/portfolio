import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Hero } from './features/home/presentation/components/hero/hero';
import { Navbar } from './shared/components/navbar/navbar';
import { About } from './features/home/presentation/components/about/about';
import { Skills } from './features/home/presentation/components/skills/skills';

@Component({
  selector: 'app-root',
  imports: [Hero, Navbar, RouterOutlet, About, Skills],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('dev-portfolio');
}
