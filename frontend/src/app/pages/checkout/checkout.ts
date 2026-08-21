import { Component, OnInit } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { Router } from '@angular/router';

import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    CurrencyPipe


  ],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})
export class CheckoutComponent implements OnInit {

  checkoutForm!: FormGroup;

  total = 0;

  constructor(
    private fb: FormBuilder,
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit(): void {

    this.total = this.cartService.getTotal();

    this.checkoutForm = this.fb.group({

      shippingAddress: [
        '',
        [
          Validators.required,
          Validators.minLength(10)
        ]
      ],

      phone: [
        '',
        [
          Validators.required,
          Validators.pattern(/^[0-9]{10,15}$/)
        ]
      ]

    });

  }

  submitOrder(): void {

    if (this.checkoutForm.invalid) {

      this.checkoutForm.markAllAsTouched();

      return;
    }

    const cartItems = this.cartService.getCart();

    const orderData = {

      items: cartItems,

      totalPrice: this.cartService.getTotal(),

      shippingAddress:
        this.checkoutForm.value.shippingAddress,

      phone:
        this.checkoutForm.value.phone

    };

    console.log('Order Data:', orderData);

    /*
      هنا Member 4 هيستخدم orderService
      لإرسال orderData للـBackend
    */

  }

}