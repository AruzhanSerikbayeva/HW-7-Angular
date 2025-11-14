import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ItemsService } from '../../../../services/items.service';
import { Item } from '../../../../services/items.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-item-details',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './item-details.html',
  styleUrls: ['./item-details.css']
})
export class ItemDetailsComponent implements OnInit {
  item?: Item;
  loading = true;
  error = '';

  constructor(private route: ActivatedRoute, private service: ItemsService) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.service.getItemById(id).subscribe({
        next: data => { this.item = data; this.loading = false; },
        error: () => { this.error = 'Item not found'; this.loading = false; }
      });
    }
  }
}
