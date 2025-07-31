import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Loginpage } from './loginpage/loginpage';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Loginpage],
  templateUrl: './app.html',
  styles: [
    `
      main{
        padding: 16px;
        padding-inline: 8px;
        color: black;
        margin: 0;
        font-family: Arial, sans-serif;
      }
    `,
  ],
})
export class App {
  protected readonly title = signal('Kompsel');
}
