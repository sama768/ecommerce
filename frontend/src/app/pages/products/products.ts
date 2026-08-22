import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';
import { ProductCard } from '../../components/product-card/product-card';

@Component({
  selector: 'app-products',
  imports: [ProductCard, FormsModule, RouterLink],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {

  products = signal<Product[]>([]);
  total = signal(0);
  categories = signal<string[]>([]);

  loading = signal(true);
  error = signal(false);

  search = '';
  category = '';
  sort = '';

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.loadCategories();
    this.loadProducts();
  }

  loadCategories() {
    this.productService.getCategories().subscribe({
      next: (categories) => this.categories.set(categories),
      error: () => this.categories.set([])
    });
  }

  loadProducts() {

    this.loading.set(true);
    this.error.set(false);

    this.productService.getProducts({
      search: this.search || undefined,
      category: this.category || undefined,
      sort: this.sort || undefined
    }).subscribe({

      next: (res) => {
        this.products.set(res.products);
        this.total.set(res.total);
        this.loading.set(false);
      },

      error: () => {
        this.error.set(true);
        this.loading.set(false);
      }

    });
  }

  onFilterChange() {
    this.loadProducts();
  }

  resetFilters() {
    this.search = '';
    this.category = '';
    this.sort = '';
    this.loadProducts();
  }
}
