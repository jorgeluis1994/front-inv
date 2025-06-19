import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Transaction } from '../models/Transactions';

@Injectable({
  providedIn: 'root'
})
export class TransactionsService {
  private readonly _http = inject(HttpClient);

  // URL base
  private readonly apiUrl = 'http://localhost:5116/api/Transactions';

  constructor() { }

  getAllTransactions(): Observable<Transaction[]> {
    return this._http.get<Transaction[]>(this.apiUrl);
  }

  deleteTransaction(id: number): Observable<void> {
    return this._http.delete<void>(`${this.apiUrl}/${id}`);
  }

  createTransaction(transaction: Transaction): Observable<void> {
    return this._http.post<void>(this.apiUrl, transaction);
  }




}


