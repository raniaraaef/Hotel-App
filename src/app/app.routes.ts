import { Routes } from '@angular/router';
import { BookingList } from './components/booking-list/booking-list';
import { NotFound } from './components/not-found/not-found';
import { authGuard } from './guards/auth.guard';
import { unsavedChangesGuard } from './guards/unsaved-changes.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'bookings', pathMatch: 'full' },
  { path: 'bookings', component: BookingList, canActivate: [authGuard] },
  {
    path: 'bookings/new',
    loadComponent: () => import('./components/new-booking/new-booking').then(m => m.NewBooking),
    canActivate: [authGuard],
  },
  {
    path: 'bookings/:id',
    loadComponent: () => import('./components/booking-detail/booking-detail').then(m => m.BookingDetail),
    canActivate: [authGuard],
    canDeactivate: [unsavedChangesGuard],
  },
  {
    path: 'register',
    loadChildren: () => import('./features/register/register.routes').then(m => m.registerRoutes),
  },
  {
    path: 'login',
    loadComponent: () => import('./components/login/login').then(m => m.Login),
  },
  { path: '**', component: NotFound },
];
