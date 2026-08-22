import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-details',
  imports: [RouterLink],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit {

  product = signal<Product | null>(null);
  loading = signal(true);
  error = signal(false);

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit() {

    const id = this.route.snapshot.paramMap.get('id');

    if (!id) {
      this.error.set(true);
      this.loading.set(false);
      return;
    }

    this.loadProduct(id);
  }

  loadProduct(id: string) {

    this.loading.set(true);
    this.error.set(false);

    this.productService.getProductById(id).subscribe({

      next: (product) => {
        this.product.set(product);
        this.loading.set(false);
      },

      error: () => {
        this.error.set(true);
        this.loading.set(false);
      }

    });
  }

  addToCart() {

    const product = this.product();

    if (product) {
      this.cartService.addToCart(product);
    }
  }
}
