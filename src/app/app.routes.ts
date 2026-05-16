import { Routes } from '@angular/router';
import { BookingList } from './components/booking-list/booking-list';
import { NotFound } from './components/not-found/not-found';
import { authGuard } from './guards/auth.guard';
import { unsavedChangesGuard } from './guards/unsaved-changes.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'bookings', pathMatch: 'full' },

  // list — protected
  { path: 'bookings', component: BookingList, canActivate: [authGuard] },

  // Task 1: new booking form — MUST be before /:id so "new" isn't treated as an id
  {
    path: 'bookings/new',
    loadComponent: () => import('./components/new-booking/new-booking').then(m => m.NewBooking),
    canActivate: [authGuard],
  },

  // detail — lazy + auth + unsaved changes
  {
    path: 'bookings/:id',
    loadComponent: () => import('./components/booking-detail/booking-detail').then(m => m.BookingDetail),
    canActivate: [authGuard],
    canDeactivate: [unsavedChangesGuard],
  },

  // Task 6: register feature — loadChildren
  {
    path: 'register',
    loadChildren: () => import('./features/register/register.routes').then(m => m.registerRoutes),
  },

  // login
  {
    path: 'login',
    loadComponent: () => import('./components/login/login').then(m => m.Login),
  },

  { path: '**', component: NotFound },
];
