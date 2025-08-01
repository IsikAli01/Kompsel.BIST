import { Component } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
    keyUpHandler(event: KeyboardEvent) {
      console.log(`user pressed the ${event.key} key`);
    }
    girisYap(){
      console.log('Giris denendi');
    }
    hesapOlustur(){
      console.log('Hesap olusturma denendi');
    }
}
