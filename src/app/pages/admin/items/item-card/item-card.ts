// import { Component, Input } from '@angular/core';
// import { CommonModule, SlicePipe } from '@angular/common';
// import { RouterModule } from '@angular/router';
// import { Item } from '../../../../services/items.service';

// @Component({
//   selector: 'app-item-card',
//   standalone: true,
//   imports: [CommonModule, SlicePipe, RouterModule],
//   templateUrl: './item-card.html',
//   styleUrls: ['./item-card.css']
// })
// export class ItemCard {
//   @Input() item!: Item;
// }

import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Item } from '../../../../services/items.service';

@Component({
  selector: 'app-item-card',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './item-card.html',
  styleUrls: ['./item-card.css']
})
export class ItemCard {
  @Input() item!: Item;

  // tilt effect variables
  rotateX = 0;
  rotateY = 0;

  onMouseMove(event: MouseEvent) {
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    this.rotateY = ((x - rect.width / 2) / rect.width) * 15;
    this.rotateX = -((y - rect.height / 2) / rect.height) * 15;
  }

  onMouseLeave() {
    this.rotateX = 0;
    this.rotateY = 0;
  }
}
