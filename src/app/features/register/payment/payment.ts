import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="register-page">
      <h2>Step 2 — Payment</h2>
      <p>Enter your payment details here.</p>
      <a routerLink="/register/confirmation">Next: Confirmation →</a>
    </div>
  `,
})
export class Payment {}
