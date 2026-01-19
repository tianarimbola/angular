import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductCard } from '../product-card/product-card';
import { MOCK_PRODUCTS, Product } from '../../mock-products';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductCard],
  templateUrl: './home-page.html',
  styleUrls: ['./home-page.css'],
})
export class HomePage {
  products: Product[] = MOCK_PRODUCTS;
  query = '';

  get filtered(): Product[] {
    const q = this.query.trim().toLowerCase();
    if (!q) return this.products;
    return this.products.filter((p) => p.product_name.toLowerCase().includes(q) || (p.type_name || '').toLowerCase().includes(q));
  }
}