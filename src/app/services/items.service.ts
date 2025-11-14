import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface Item {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  image: string;
  rating: { rate: number; count: number };
}

@Injectable({ providedIn: 'root' })
export class ItemsService {
  private apiUrl = 'https://fakestoreapi.com/products';

  constructor(private http: HttpClient) {}

  getItems(query?: string): Observable<Item[]> {
    return this.http.get<Item[]>(this.apiUrl).pipe(
      map(items => {
        if (!query) return items;

        const q = query.toLowerCase();

        return items.filter(item => {
          const isIdMatch = item.id.toString() === q;
          const isTitleMatch = item.title.toLowerCase().includes(q);
          return isIdMatch || isTitleMatch;
        });
      })
    );
  }

  getItemById(id: number | string): Observable<Item> {
    return this.http.get<Item>(`${this.apiUrl}/${id}`);
  }
}

