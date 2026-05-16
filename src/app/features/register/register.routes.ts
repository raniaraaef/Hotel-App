import { Routes } from '@angular/router';

export const registerRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./personal-info/personal-info').then(m => m.PersonalInfo),
  },
  {
    path: 'payment',
    loadComponent: () => import('./payment/payment').then(m => m.Payment),
  },
  {
    path: 'confirmation',
    loadComponent: () => import('./confirmation/confirmation').then(m => m.Confirmation),
  },
];
