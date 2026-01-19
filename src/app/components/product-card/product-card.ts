import { Component, Input } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { Product } from '../../mock-products';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-card.html',
  styleUrls: ['./product-card.css'],
})
export class ProductCard {
  @Input() product!: Product;
}