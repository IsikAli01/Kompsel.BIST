import { Component } from '@angular/core';
import { UserService, User } from '../service/userservice';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

@Component({
  standalone: false,
  selector: 'app-signuppage',
  templateUrl: './signuppage.html',
  styleUrl: './signuppage.scss'
})
export class Signuppage {
  user: User = { username: '', password: '' };

  constructor(private userService: UserService) {}

  onRegister() {
    this.userService.register(this.user).subscribe({
      next: () => alert('Registered successfully!'),
      error: err => console.error('Registration error:', err)
    });
  }
}
