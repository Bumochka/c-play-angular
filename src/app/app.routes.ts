import { Routes } from '@angular/router';
import { Auth } from './auth/auth';
import { Login } from './auth/login/login';
import { Registration } from './auth/registration/registration';
import { System } from './system/system';
import { HomePage } from './system/home-page/home-page';
import { CatalogPage } from './system/catalog-page/catalog-page';
import { ProductPage } from './system/product-page/product-page';
import { ManagePage } from './system/manage-page/manage-page';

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
  {
    path: 'system',
    component: System,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: HomePage },
      { path: 'catalog', component: CatalogPage },
      { path: 'product', component: ProductPage },
      { path: 'manage', component: ManagePage },
    ],
  },
];
