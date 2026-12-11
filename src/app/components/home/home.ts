import { AsyncPipe } from '@angular/common';
import { Component } from '@angular/core';
import { Store, createSelector } from '@ngrx/store';
import { Observable } from 'rxjs';
import { increaseCounter, decreaseCounter } from '../../store/counter/counter.action';
import { DashboardError } from '../dashboard-error/dashboard-error';
interface AppState {
  counter: number;
  language: string;
}
const selectCounter = createSelector(
  (state: AppState) => state.counter,
  (counter) => counter,
);
@Component({
  selector: 'app-home',
  imports: [AsyncPipe, DashboardError],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  counter: Observable<number>;
  constructor(private store: Store<AppState>) {
    this.counter = this.store.select(selectCounter);
  }
  increaseCounter() {
    this.store.dispatch(increaseCounter());
  }
  decreaseCounter() {
    this.store.dispatch(decreaseCounter());
  }
}
