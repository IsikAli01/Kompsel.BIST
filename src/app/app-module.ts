import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Signuppage } from './signuppage/signuppage';
import { Loginpage } from './loginpage/loginpage';
import { Login } from './components/login/login';
import { Info } from './components/info/info';
import { Header } from './components/header/header';
import { App } from './app';
import { RouterOutlet } from '@angular/router';

@NgModule({
  declarations: [
    App,
    Login,
    Loginpage,
    Signuppage,
    Info,
    Header
  ],
  bootstrap: [App],
  imports: [
    CommonModule,
    FormsModule,
    RouterOutlet
    
  ]
})
export class AppModule { }
