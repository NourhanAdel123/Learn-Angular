import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Products } from './components/products/products';
import { NotFound } from './components/not-found/not-found';
import { Details } from './components/details/details';
import { Order } from './components/order/order';
import { Register } from './components/register/register';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'Home', component: Home },
  { path: 'About', component: About },
  {
    path: 'Products',
    loadComponent: () => import('./components/order/order').then((obj) => obj.Order),
  },
  { path: 'Details/:id', component: Details },
  { path: 'Register', component: Register },
  { path: '**', component: NotFound },
];
