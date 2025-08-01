import { Component, signal } from '@angular/core';
import { Info } from '../components/info/info';
import { Login } from '../components/login/login';

@Component({
  standalone: false,
  selector: 'app-loginpage',
  templateUrl: './loginpage.html',
  styleUrl: './loginpage.scss'
})
export class Loginpage {
  protected readonly about = signal(
    'Turkiyenin en yeni ve en cok tecih edilen online bilgisayar alim satim platformuna hosgeldiniz!'
    );
}

