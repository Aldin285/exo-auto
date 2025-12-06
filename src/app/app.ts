import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CourListe } from './Features/Cours/Components/cour-liste/cour-liste';
import { Header } from './Shared/header/header';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('exo-auto');
}
