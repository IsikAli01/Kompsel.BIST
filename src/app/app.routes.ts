import { Routes } from '@angular/router';
import { Loginpage } from './loginpage/loginpage';
import { Signuppage } from './signuppage/signuppage';

export const routes: Routes = [
    { path: 'login', component: Loginpage },
    { path: 'register', component: Signuppage },
    { path: '', redirectTo: '/login', pathMatch: 'full' }

];
