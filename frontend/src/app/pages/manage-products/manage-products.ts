import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-manage-products',
  imports: [FormsModule, RouterLink],
  templateUrl: './manage-products.html',
  styleUrl: './manage-products.css',
})
export class ManageProducts implements OnInit {

  products = signal<Product[]>([]);
  loading = signal(true);
  error = signal(false);

  saving = signal(false);
  formError = signal<string | null>(null);

  editingId = signal<string | null>(null);

  emptyForm: Product = {
    title: '',
    description: '',
    price: 0,
    discountPercentage: 0,
    rating: 0,
    stock: 0,
    brand: '',
    category: '',
    thumbnail: '',
    images: []
  };

  form: Product = { ...this.emptyForm };
  imagesText = '';

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {

    this.loading.set(true);
    this.error.set(false);

    this.productService.getProducts({ limit: 200 }).subscribe({

      next: (res) => {
        this.products.set(res.products);
        this.loading.set(false);
      },

      error: () => {
        this.error.set(true);
        this.loading.set(false);
      }

    });
  }

  startCreate() {
    this.editingId.set(null);
    this.form = { ...this.emptyForm };
    this.imagesText = '';
    this.formError.set(null);
  }

  startEdit(product: Product) {
    this.editingId.set(product._id ?? null);
    this.form = { ...product };
    this.imagesText = (product.images ?? []).join(', ');
    this.formError.set(null);
  }

  cancelEdit() {
    this.startCreate();
  }

  submit() {

    if (!this.form.title || this.form.title.trim().length < 2) {
      this.formError.set('Title must be at least 2 characters.');
      return;
    }

    if (!this.form.description || !this.form.description.trim()) {
      this.formError.set('Description is required.');
      return;
    }

    if (this.form.price === null || this.form.price === undefined || this.form.price < 0) {
      this.formError.set('Price must be a positive number.');
      return;
    }

    this.formError.set(null);
    this.saving.set(true);

    const payload: Product = {
      ...this.form,
      images: this.imagesText
        .split(',')
        .map(img => img.trim())
        .filter(img => img.length > 0)
    };

    const id = this.editingId();

    const request$ = id
      ? this.productService.updateProduct(id, payload)
      : this.productService.addProduct(payload);

    request$.subscribe({

      next: () => {
        this.saving.set(false);
        this.startCreate();
        this.loadProducts();
      },

      error: (err) => {
        this.saving.set(false);
        const messages = err?.error?.errors?.map((e: any) => e.msg).join(', ');
        this.formError.set(messages || err?.error?.error || 'Something went wrong while saving the product.');
      }

    });
  }

  remove(product: Product) {

    if (!product._id) {
      return;
    }

    if (!confirm(`Delete "${product.title}"? This cannot be undone.`)) {
      return;
    }

    this.productService.deleteProduct(product._id).subscribe({

      next: () => {
        this.loadProducts();

        if (this.editingId() === product._id) {
          this.startCreate();
        }
      },

      error: () => {
        this.error.set(true);
      }

    });
  }
}
