import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    },

    {
        path: 'home',
        loadComponent: () =>
            import('./pages/home/home')
                .then(m => m.Home)
    },

    {
        path: 'products',
        loadComponent: () =>
            import('./pages/products/products')
                .then(m => m.Products)
    },

    {
        path: 'products/manage',
        loadComponent: () =>
            import('./pages/manage-products/manage-products')
                .then(m => m.ManageProducts)
    },

    {
        path: 'products/:id',
        loadComponent: () =>
            import('./pages/product-details/product-details')
                .then(m => m.ProductDetails)
    },

    {
        path: 'login',
        loadComponent: () =>
            import('./pages/login/login')
                .then(m => m.Login)
    },

    {
        path: 'register',
        loadComponent: () =>
            import('./pages/register/register')
                .then(m => m.Register)
    },

    {
        path: 'cart',
        loadComponent: () =>
            import('./pages/cart/cart')
                .then(m => m.CartComponent)
    },

    {
        path: 'checkout',
        loadComponent: () =>
            import('./pages/checkout/checkout')
                .then(m => m.CheckoutComponent)
    },

    {
        path: 'orders',
        loadComponent: () =>
            import('./pages/orders/orders')
                .then(m => m.Orders)
    },

    {
        path: '**',
        loadComponent: () =>
            import('./pages/not-found/not-found')
                .then(m => m.NotFound)
    }
];