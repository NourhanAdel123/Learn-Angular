import { createAction, props } from '@ngrx/store';

export const changeLanguage = createAction('changeLang', props<{ lang: string }>());
