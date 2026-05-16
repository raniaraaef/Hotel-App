import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div style="text-align:center; padding: 3rem; color:#cdd6f4">
      <h2>404 — Page Not Found</h2>
      <p>The page you're looking for doesn't exist.</p>
      <a routerLink="/bookings" style="color:#89b4fa">← Back to Bookings</a>
    </div>
  `,
})
export class NotFound {}
