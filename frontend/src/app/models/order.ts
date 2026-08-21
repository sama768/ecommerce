export interface OrderItem {
  product: string | {
    _id: string;
    name: string;
    price: number;
  };

  quantity: number;
  price: number;
}

export interface Order {
  _id?: string;

  user: string | {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
  };

  items: OrderItem[];

  totalPrice: number;

 status?:
  | 'pending'
  | 'confirmed'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

  shippingAddress: string;

  createdAt?: string;
  updatedAt?: string;
}