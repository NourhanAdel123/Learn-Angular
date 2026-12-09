import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';
import { Products } from './components/products/products';
import { Order } from './components/order/order';
import { createSelector, Store } from '@ngrx/store';
import { Observable } from 'rxjs';
interface AppState {
  counter: number;
  language: string;
}
const selectLanguage = createSelector(
  (state: AppState) => state.language,
  (lang) => lang,
);
@Component({
  selector: 'app-root',
  imports: [Header, Footer, Order, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('ecommerceApp');
  currentLang: Observable<string>;
  lang!: string;

  constructor(private store: Store<{ counter: number; language: string }>) {
    this.currentLang = this.store.select(selectLanguage);
    this.currentLang.subscribe((val) => (this.lang = val));
  }
}
