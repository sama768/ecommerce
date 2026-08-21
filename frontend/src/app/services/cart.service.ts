import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem } from '../models/cart-item';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartSubject = new BehaviorSubject<CartItem[]>([]);

  cart$ = this.cartSubject.asObservable();

  addToCart(product: Product) {

    const cart = this.cartSubject.value;

    const existingItem = cart.find(
      item => item.product._id === product._id
    );

    if (existingItem) {

      existingItem.quantity++;

      this.cartSubject.next([...cart]);

    } else {

      this.cartSubject.next([
        ...cart,
        {
          product,
          quantity: 1
        }
      ]);

    }
  }

  increaseQuantity(productId: string) {

    const cart = this.cartSubject.value;

    const item = cart.find(
      item => item.product._id === productId
    );

    if (item) {
      item.quantity++;
    }

    this.cartSubject.next([...cart]);
  }

  decreaseQuantity(productId: string) {

    const cart = this.cartSubject.value;

    const item = cart.find(
      item => item.product._id === productId
    );

    if (!item) return;

    if (item.quantity > 1) {
      item.quantity--;
    } else {
      this.removeFromCart(productId);
      return;
    }

    this.cartSubject.next([...cart]);
  }

  removeFromCart(productId: string) {

    const cart = this.cartSubject.value.filter(
      item => item.product._id !== productId
    );

    this.cartSubject.next(cart);
  }

  getCartCount(): number {

    return this.cartSubject.value.reduce(
      (total, item) => total + item.quantity,
      0
    );
  }

  getTotal(): number {

    return this.cartSubject.value.reduce(
      (total, item) =>
        total + item.product.price * item.quantity,
      0
    );
  }
}