import { createReducer, on } from '@ngrx/store';
import { changeLanguage } from './language.action';
let intial = 'ar';

export const langReducer = createReducer(
  intial,
  on(changeLanguage, (state, action) => action.lang),
);
