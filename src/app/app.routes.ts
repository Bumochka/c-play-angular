import { Routes } from '@angular/router';
import { Auth } from './auth/auth';
import { Login } from './auth/login/login';
import { Registration } from './auth/registration/registration';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: '',
    component: Auth,
    children: [
      { path: 'login', component: Login },
      { path: 'registration', component: Registration },
    ],
  },
];
