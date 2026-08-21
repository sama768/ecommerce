import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OrderService } from '../../services/order.service';
import { Order } from '../../models/order';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './orders.html',
  styleUrl: './orders.css'
})
export class OrdersComponent implements OnInit {

  private orderService = inject(OrderService);

  orders: Order[] = [];

  loading = false;

  errorMessage = '';


  ngOnInit(): void {
    this.getOrders();
  }


  getOrders(): void {

    this.loading = true;
    this.errorMessage = '';

    this.orderService.getAllOrders().subscribe({

      next: (data) => {
        this.orders = data;
        this.loading = false;
      },

      error: (error) => {
        console.log(error);
        this.errorMessage = 'Failed to load orders';
        this.loading = false;
      }

    });
  }


  getProductName(
    product: Order['items'][number]['product']
  ): string {

    if (typeof product === 'string') {
      return product;
    }

    return product.name;
  }

}