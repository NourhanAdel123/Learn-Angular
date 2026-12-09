import { Component, computed, effect, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  templateUrl: './about.html',
})
export class About {
  count = signal(0);
  user = signal({
    name: 'Nourhan',
    age: 24,
    job: 'Developer',
  });
  products = signal([
    { name: 'Laptop', price: 20000, quantity: 3 },
    { name: 'Mouse', price: 500, quantity: 3 },
  ]);

  totalPrice = computed(() => this.products().reduce((acc, curr) => acc + curr.price, 0));

  constructor() {
    effect(() => {
      console.log('count changed', this.count());
    });
  }
  increase() {
    this.count.update((value) => value + 1);
  }

  decrease() {
    this.count.update((value) => value - 1);
  }

  readData() {
    return this.user().name;
  }

  showProducts() {
    return this.products;
  }
}
