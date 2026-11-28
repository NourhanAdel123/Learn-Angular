import { Component } from '@angular/core';
import { Iproduct } from '../../models/iproduct';
import { CommonModule } from '@angular/common';
import { Icategory } from '../../models/icategory';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-products',
  imports: [CommonModule, FormsModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  products: Iproduct[];
  totalPrice: number;
  categories: Icategory[];
  selectedCategory: number = 1;

  constructor() {
    this.products = [
      {
        id: 1,
        name: 'Product1',
        price: 100,
        image: 'https://placehold.co/300x200?text=Product1',
        stock: 0,
        description: 'Product1 description',
        catId: 1,
      },
      {
        id: 2,
        name: 'Product2',
        price: 100,
        image: 'https://placehold.co/300x200?text=Product2',
        stock: 10,
        description: 'Product1 description',
        catId: 1,
      },
      {
        id: 3,
        name: 'Product3',
        price: 100,
        image: 'https://placehold.co/300x200?text=Product3',
        stock: 10,
        description: 'Product1 description',
        catId: 2,
      },
      {
        id: 4,
        name: 'Product4',
        price: 100,
        image: 'https://placehold.co/300x200?text=Product4',
        stock: 10,
        description: 'Product1 description',
        catId: 2,
      },
      {
        id: 5,
        name: 'Product5',
        price: 100,
        image: 'https://placehold.co/300x200?text=Product5',
        stock: 10,
        description: 'Product1 description',
        catId: 3,
      },
      {
        id: 6,
        name: 'Product6',
        price: 100,
        image: 'https://placehold.co/300x200?text=Product6',
        stock: 10,
        description: 'Product1 description',
        catId: 3,
      },
    ];
    this.totalPrice = 0;
    this.categories = [
      {
        id: 1,
        name: 'Category1',
      },
      {
        id: 2,
        name: 'Category2',
      },
      {
        id: 3,
        name: 'Category3',
      },
    ];
  }

  buy(price: number, quantity: number) {
    this.totalPrice += price * quantity;
  }
  trackItem(index: number, item: Iproduct) {
    return item.id;
  }
}
