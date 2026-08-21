import { Routes } from '@angular/router';
import { Cart } from './pages/cart/cart';
import { Checkout } from './pages/checkout/checkout';
import { Home } from './pages/home/home';
import { Login } from './pages/login/login';
import { NotFound } from './pages/not-found/not-found';
import { Orders } from './pages/orders/orders';
import { ProductDetails } from './pages/product-details/product-details';
import { Products } from './pages/products/products';
import { Register } from './pages/register/register';

export const routes: Routes = [
	{ path: '', component: Home },
	{ path: 'products', component: Products },
	{ path: 'products/:id', component: ProductDetails },
	{ path: 'cart', component: Cart },
	{ path: 'checkout', component: Checkout },
	{ path: 'orders', component: Orders },
	{ path: 'login', component: Login },
	{ path: 'register', component: Register },
	{ path: '**', component: NotFound },
];
