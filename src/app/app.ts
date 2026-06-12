import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Pockemon } from "../pokemon/pockemon";

@Component({
  selector: 'app-root',
  imports: [ Pockemon],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('pokemon');
}
