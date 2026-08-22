import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

import { CartService } from '../../services/cart.service';
import { CartItem } from '../../models/cart-item';
import { CartItemComponent } from '../../components/cart-item/cart-item';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    CartItemComponent
  ],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class CartComponent implements OnInit {

  cartItems: CartItem[] = [];

  total = 0;

  constructor(
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit(): void {

    this.cartService.cart$.subscribe(cart => {

      this.cartItems = cart;

      this.total = this.cartService.getTotal();

    });

  }

  increase(productId: string): void {
    this.cartService.increaseQuantity(productId);
  }

  decrease(productId: string): void {
    this.cartService.decreaseQuantity(productId);
  }

  remove(productId: string): void {
    this.cartService.removeFromCart(productId);
  }

  clearCart(): void {
    this.cartService.clearCart();
  }

  goToCheckout(): void {

    if (this.cartItems.length === 0) {
      return;
    }

    this.router.navigate(['/checkout']);

  }
}