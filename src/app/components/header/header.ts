import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { createSelector, Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { changeLanguage } from '../../store/language/language.action';
interface AppState {
  counter: number;
  language: string;
}
const selectLanguage = createSelector(
  (state: AppState) => state.language,
  (lang) => lang,
);
@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  currentLang: Observable<string>;
  lang!: string;

  constructor(private store: Store<{ counter: number; language: string }>) {
    this.currentLang = this.store.select(selectLanguage);
    this.currentLang.subscribe((val) => (this.lang = val));
  }

  changLang() {
    this.store.dispatch(changeLanguage({ lang: this.lang == 'en' ? 'ar' : 'en' }));
  }
}
