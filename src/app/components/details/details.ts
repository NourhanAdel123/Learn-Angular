import { Component, OnInit, Signal, signal } from '@angular/core';
import { Iproduct } from '../../models/iproduct';
import { ActivatedRoute } from '@angular/router';
import { ApiProducts } from '../../services/api-products';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit {
  currentId: number = 0;
  product = signal<Iproduct | null>(null);
  constructor(
    private _activatedRoute: ActivatedRoute,
    private apiProducts: ApiProducts,
  ) {}
  ngOnInit(): void {
    this.currentId = Number(this._activatedRoute.snapshot.paramMap.get('id'));
    this.apiProducts.getProductById(this.currentId).subscribe({
      next: (response) => {
        this.product.set(response);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
