import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Products } from './components/products/products';
import { NotFound } from './components/not-found/not-found';

export const routes: Routes = [
  { path: 'Home', component: Home },
  { path: 'About', component: About },
  { path: 'Products', component: Products },
  { path: '**', component: NotFound },
];
