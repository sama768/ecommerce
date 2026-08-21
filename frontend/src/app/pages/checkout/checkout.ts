import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { Router } from '@angular/router';

import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})
export class CheckoutComponent {

  private fb = inject(FormBuilder);
  private orderService = inject(OrderService);
  private router = inject(Router);


  checkoutForm = this.fb.group({

    shippingAddress: [
      '',
      [
        Validators.required,
        Validators.minLength(10)
      ]
    ]

  });


  submitting = false;

  errorMessage = '';


  submitOrder(): void {

    if (this.checkoutForm.invalid) {

      this.checkoutForm.markAllAsTouched();

      return;
    }


    this.submitting = true;
    this.errorMessage = '';


    /*
      Temporary data.
      Later we will get these values
      from CartService and AuthService.
    */

    const order = {

      user: 'USER_ID',

      items: [
        {
          product: 'PRODUCT_ID',
          quantity: 1,
          price: 100
        }
      ],

      totalPrice: 100,

      shippingAddress:
        this.checkoutForm.value.shippingAddress!

    };


    this.orderService.createOrder(order).subscribe({

      next: () => {

        this.submitting = false;

        this.router.navigate(['/orders']);

      },

      error: (error) => {

        console.log(error);

        this.submitting = false;

        this.errorMessage =
          'Failed to create order';

      }

    });

  }

}