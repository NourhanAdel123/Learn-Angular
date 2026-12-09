import { inject, Injectable } from '@angular/core';
import { createEffect, ofType, Actions } from '@ngrx/effects';
import { tap } from 'rxjs';
import { changeLanguage } from './language.action';

@Injectable()
export class LanguageEffect {
  private actions = inject(Actions);
  saveLang = createEffect(
    () =>
      this.actions.pipe(
        ofType(changeLanguage),
        tap((action) => {
          localStorage.setItem('lang', action.lang);
        }),
      ),
    { dispatch: false },
  );
}
