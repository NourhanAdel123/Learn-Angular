import { AsyncPipe } from '@angular/common';
import { Component } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Store, createSelector } from '@ngrx/store';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { Observable } from 'rxjs';
import { increaseCounter, decreaseCounter } from '../../store/counter/counter.action';
import { changeLanguage } from '../../store/language/language.action';
import { DashboardError } from '../dashboard-error/dashboard-error';
interface AppState {
  counter: number;
  language: string;
}
const selectCounter = createSelector(
  (state: AppState) => state.counter,
  (counter) => counter,
);
const selectLanguage = createSelector(
  (state: AppState) => state.language,
  (lang) => lang,
);
@Component({
  selector: 'app-home',
  imports: [AsyncPipe, DashboardError, TranslatePipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  counter: Observable<number>;
  currentLang = 'ar';
  constructor(
    private store: Store<AppState>,
    private translate: TranslateService,
  ) {
    this.counter = this.store.select(selectCounter);
    this.translate.addLangs(['ar', 'en']);
    this.store
      .select(selectLanguage)
      .pipe(takeUntilDestroyed())
      .subscribe((lang) => {
        this.currentLang = lang;
        this.translate.use(lang);
      });
  }
  increaseCounter() {
    this.store.dispatch(increaseCounter());
  }
  decreaseCounter() {
    this.store.dispatch(decreaseCounter());
  }
  useLanguage(lang: string) {
    this.translate.use(lang);
    this.store.dispatch(changeLanguage({ lang }));
  }
}
