// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';
// import { Router, ActivatedRoute, RouterModule } from '@angular/router';
// import { ItemsService, Item } from '../../../../services/items.service';
// import { ItemCard } from '../item-card/item-card';

// @Component({
//   selector: 'app-items-list',
//   standalone: true,
//   imports: [CommonModule, FormsModule, RouterModule, ItemCard],
//   templateUrl: './items-list.html',
//   styleUrls: ['./items-list.css']
// })
// export class ItemsListComponent implements OnInit {
//   items: Item[] = [];
//   loading = false;
//   error = '';
//   searchQuery = '';

//   constructor(
//     private service: ItemsService,
//     private route: ActivatedRoute,
//     private router: Router
//   ) {}

//   ngOnInit() {
//     this.route.queryParamMap.subscribe(params => {
//       this.searchQuery = params.get('q') || '';
//       this.loadItems();
//     });
//   }

//   loadItems() {
//     this.loading = true;

//     this.service.getItems(this.searchQuery).subscribe({
//       next: (data) => {
//         this.items = data;
//         this.loading = false;
//       },
//       error: () => {
//         this.error = 'Failed to load items';
//         this.loading = false;
//       }
//     });
//   }

//   search() {
//     this.router.navigate([], { queryParams: { q: this.searchQuery } });
//   }
// }

import { Component, OnInit } from '@angular/core';
import { Item, ItemsService } from '../../../../services/items.service';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ItemCard } from '../item-card/item-card';
import { debounceTime, distinctUntilChanged, Subject } from 'rxjs';

@Component({
  selector: 'app-items-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, ItemCard],
  templateUrl: './items-list.html',
  styleUrls: ['./items-list.css']
})
export class ItemsListComponent implements OnInit {
  items: Item[] = [];
  loading = false;
  error = '';
  searchQuery = '';
  private searchSubject = new Subject<string>();

  constructor(private service: ItemsService, private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    // Подписка на query params
    this.route.queryParamMap.subscribe(params => {
      this.searchQuery = params.get('q') || '';
      this.fetchItems();
    });

    // Debounce для ввода
    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(query => {
      this.router.navigate([], { queryParams: { q: query } });
    });
  }

  fetchItems() {
    this.loading = true;
    this.error = '';
    this.service.getItems(this.searchQuery).subscribe({
      next: data => { this.items = data; this.loading = false; },
      error: () => { this.error = 'Failed to load items'; this.loading = false; }
    });
  }

  onSearchInput() {
    this.searchSubject.next(this.searchQuery);
  }
}
