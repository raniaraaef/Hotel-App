import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

export interface Credentials { username: string; password: string; }

const USERS: Record<string, { role: string; token: string }> = {
  'admin/admin123': { role: 'admin', token: 'token-admin-xyz' },
  'staff/staff123': { role: 'staff', token: 'token-staff-xyz' },
};

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly TOKEN_KEY = 'hotel_token';
  private readonly ROLE_KEY  = 'hotel_role';
  private readonly USER_KEY  = 'hotel_username';

  constructor(private router: Router) {}

  login(username: string, password: string): boolean {
    const entry = USERS[`${username}/${password}`];
    if (entry) {
      localStorage.setItem(this.TOKEN_KEY, entry.token);
      localStorage.setItem(this.ROLE_KEY,  entry.role);
      localStorage.setItem(this.USER_KEY,  username);
      return true;
    }
    const registered = JSON.parse(localStorage.getItem('hotel_registered_users') || '{}');
    const regEntry = registered[`${username}/${password}`];
    if (regEntry) {
      localStorage.setItem(this.TOKEN_KEY, regEntry.token);
      localStorage.setItem(this.ROLE_KEY,  regEntry.role);
      localStorage.setItem(this.USER_KEY,  username);
      return true;
    }
    return false;
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.ROLE_KEY);
    localStorage.removeItem(this.USER_KEY);
    this.router.navigate(['/login']);
  }

  getToken(): string | null  { return localStorage.getItem(this.TOKEN_KEY); }
  getRole(): string | null   { return localStorage.getItem(this.ROLE_KEY); }
  getUsername(): string | null { return localStorage.getItem(this.USER_KEY); }
  isLoggedIn(): boolean      { return !!this.getToken(); }
}
