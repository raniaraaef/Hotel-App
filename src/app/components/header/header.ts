import { Component } from '@angular/core';
import { TitleCasePipe } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [TitleCasePipe],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  constructor(public auth: AuthService) {}

  get welcomeMessage(): string {
    const role = this.auth.getRole();
    if (role === 'admin') return 'Welcome, Rania';
    if (role === 'staff') return 'Staff';
    return `Welcome, ${this.auth.getUsername() ?? 'Guest'}`;
  }

  get welcomeInitial(): string {
    const role = this.auth.getRole();
    if (role === 'admin') return 'R';
    if (role === 'staff') return 'S';
    return (this.auth.getUsername() ?? 'G')[0].toUpperCase();
  }
}
