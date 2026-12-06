import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Iproduct } from '../models/iproduct';
import { environment } from '../../environments/environment';
@Injectable({
  providedIn: 'root',
})
export class ApiProducts {
  constructor(private httpClient: HttpClient) {}

  getAllProducts(): Observable<Iproduct[]> {
    return this.httpClient.get<Iproduct[]>(`${environment.baseUrl}`);
  }

  getProductById(id: number): Observable<Iproduct> {
    return this.httpClient.get<Iproduct>(`${environment.baseUrl}/${id}`);
  }

  getProductByCatId(catId: number): Observable<Iproduct[]> {
    return this.httpClient.get<Iproduct[]>(`${environment.baseUrl}?categoryId=${catId}`);
  }
}
