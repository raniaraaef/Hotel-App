import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  username = '';
  password = '';
  error    = '';

  constructor(private auth: AuthService, private router: Router) {}

  login(): void {
    const ok = this.auth.login(this.username, this.password);
    if (ok) {
      this.router.navigate(['/bookings']);
    } else {
      this.error = 'Invalid username or password';
    }
  }
}
