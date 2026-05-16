import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-confirmation',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="register-page">
      <h2>Step 3 — Confirmation</h2>
      <p>Your registration is complete!</p>
      <a routerLink="/bookings">← Back to Bookings</a>
    </div>
  `,
})
export class Confirmation {}
