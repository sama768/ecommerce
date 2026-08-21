export interface OrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface CreateOrder {
  items: OrderItem[];
  totalPrice: number;
  shippingAddress: string;
  phone: string;
}