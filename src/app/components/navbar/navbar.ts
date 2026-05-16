import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { AsyncPipe, CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, AsyncPipe, CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  showNotifications = false;

  constructor(
    public auth: AuthService,
    public notify: NotificationService,
    private router: Router,
  ) {}

  logout(): void {
    this.auth.logout();
  }

  toggleNotifications(): void {
    this.showNotifications = !this.showNotifications;
  }

  clearAll(): void {
    this.notify.clear();
    this.showNotifications = false;
  }
}
