import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';
import { ProductCard } from '../../components/product-card/product-card';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ProductCard],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {

  featuredProducts = signal<Product[]>([]);
  loading = signal(true);
  error = signal(false);

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.loadFeaturedProducts();
  }

  loadFeaturedProducts() {

    this.loading.set(true);
    this.error.set(false);

    this.productService.getProducts({ limit: 4, sort: 'rating-desc' }).subscribe({

      next: (res) => {
        this.featuredProducts.set(res.products);
        this.loading.set(false);
      },

      error: () => {
        this.error.set(true);
        this.loading.set(false);
      }

    });
  }
}
