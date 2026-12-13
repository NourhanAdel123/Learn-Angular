import { Component, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';
import { Order } from './components/order/order';
import { createSelector, Store } from '@ngrx/store';
import { TranslateService } from '@ngx-translate/core';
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

  constructor(
    private store: Store<{ counter: number; language: string }>,
    private translate: TranslateService,
  ) {
    this.translate.addLangs(['ar', 'en']);
    this.currentLang = this.store.select(selectLanguage);
    this.currentLang.pipe(takeUntilDestroyed()).subscribe((val) => {
      this.lang = val;
      this.translate.use(val);
    });
  }
}
