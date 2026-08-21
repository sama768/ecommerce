import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem } from '../models/cart-item';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private cartSubject = new BehaviorSubject<CartItem[]>([]);

  cart$ = this.cartSubject.asObservable();

  getCart(): CartItem[] {
    return this.cartSubject.value;
  }

  addToCart(item: CartItem): void {
    const currentCart = this.cartSubject.value;

    const existingItem = currentCart.find(
      cartItem => cartItem.productId === item.productId
    );

    if (existingItem) {

      const updatedCart = currentCart.map(cartItem =>
        cartItem.productId === item.productId
          ? {
              ...cartItem,
              quantity: cartItem.quantity + item.quantity
            }
          : cartItem
      );

      this.cartSubject.next(updatedCart);

    } else {

      this.cartSubject.next([
        ...currentCart,
        item
      ]);
    }
  }

  removeFromCart(productId: string): void {

    const updatedCart = this.cartSubject.value.filter(
      item => item.productId !== productId
    );

    this.cartSubject.next(updatedCart);
  }

  increaseQuantity(productId: string): void {

    const updatedCart = this.cartSubject.value.map(item =>
      item.productId === productId
        ? {
            ...item,
            quantity: item.quantity + 1
          }
        : item
    );

    this.cartSubject.next(updatedCart);
  }

  decreaseQuantity(productId: string): void {

    const updatedCart = this.cartSubject.value
      .map(item =>
        item.productId === productId
          ? {
              ...item,
              quantity: item.quantity - 1
            }
          : item
      )
      .filter(item => item.quantity > 0);

    this.cartSubject.next(updatedCart);
  }

  clearCart(): void {
    this.cartSubject.next([]);
  }

  getTotal(): number {

    return this.cartSubject.value.reduce(
      (total, item) =>
        total + item.price * item.quantity,
      0
    );
  }

  getCartCount(): number {

    return this.cartSubject.value.reduce(
      (count, item) =>
        count + item.quantity,
      0
    );
  }
}