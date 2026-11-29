import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, ViewChild, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Icategory } from '../../models/icategory';
import { Products } from '../products/products';

@Component({
  selector: 'app-order',
  imports: [FormsModule, CommonModule, Products],
  templateUrl: './order.html',
  styleUrl: './order.css',
})
export class Order implements AfterViewInit {
  categories: Icategory[];
  selectedCategory: number = 0;
  recievedTotalPrice: number = 0;
  @ViewChild('myInput') myinput!: ElementRef;

  constructor() {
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
  ngAfterViewInit(): void {
    this.myinput.nativeElement.value = 'nourhan';
  }
  filterProducts() {}
  clacTotalPrice(totalPrice: number) {
    this.recievedTotalPrice = totalPrice;
  }
}
