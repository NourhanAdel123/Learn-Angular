import { Component, EventEmitter, Input, OnChanges, OnInit, Output } from '@angular/core';
import { Iproduct } from '../../models/iproduct';
import { CommonModule } from '@angular/common';
import { Icategory } from '../../models/icategory';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiProducts } from '../../services/api-products';

@Component({
  selector: 'app-products',
  imports: [CommonModule, FormsModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnChanges, OnInit {
  products!: Iproduct[];
  totalPrice!: number;
  filteredproducts!: Iproduct[];
  @Input() reciviedCatId: number = 0;
  @Output() onTotalPriceChanged: EventEmitter<number>;

  constructor(
    private router: Router,
    private apiProductsService: ApiProducts,
  ) {
    // this.products = [
    //   {
    //     id: 1,
    //     name: 'Product1',
    //     price: 100,
    //     image: 'https://placehold.co/300x200?text=Product1',
    //     stock: 0,
    //     description: 'Product1 description',
    //     catId: 1,
    //   },
    //   {
    //     id: 2,
    //     name: 'Product2',
    //     price: 100,
    //     image: 'https://placehold.co/300x200?text=Product2',
    //     stock: 10,
    //     description: 'Product1 description',
    //     catId: 1,
    //   },
    //   {
    //     id: 3,
    //     name: 'Product3',
    //     price: 100,
    //     image: 'https://placehold.co/300x200?text=Product3',
    //     stock: 10,
    //     description: 'Product1 description',
    //     catId: 2,
    //   },
    //   {
    //     id: 4,
    //     name: 'Product4',
    //     price: 100,
    //     image: 'https://placehold.co/300x200?text=Product4',
    //     stock: 10,
    //     description: 'Product1 description',
    //     catId: 2,
    //   },
    //   {
    //     id: 5,
    //     name: 'Product5',
    //     price: 100,
    //     image: 'https://placehold.co/300x200?text=Product5',
    //     stock: 10,
    //     description: 'Product1 description',
    //     catId: 3,
    //   },
    //   {
    //     id: 6,
    //     name: 'Product6',
    //     price: 100,
    //     image: 'https://placehold.co/300x200?text=Product6',
    //     stock: 10,
    //     description: 'Product1 description',
    //     catId: 3,
    //   },
    // ];
    // this.totalPrice = 0;
    // this.filteredproducts = this.products;
    this.onTotalPriceChanged = new EventEmitter<number>();
  }
  ngOnInit() {
    this.apiProductsService.getAllProducts().subscribe({
      next: (response) => {
        this.products = response;
        this.filterproducts();
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
  ngOnChanges() {
    this.filterproducts();
  }

  buy(price: number, quantity: number) {
    this.totalPrice += price * quantity;
    this.onTotalPriceChanged.emit(this.totalPrice);
  }
  trackItem(index: number, item: Iproduct) {
    return item.id;
  }
  filterproducts() {
    if (this.reciviedCatId == 0) {
      this.filteredproducts = this.products;
    } else {
      this.filteredproducts = this.products.filter((prodct) => prodct.catId == this.reciviedCatId);
    }
  }
  viewDetails(id: number) {
    this.router.navigateByUrl(`/Details/${id}`);
  }
}
