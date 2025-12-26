import { Routes } from '@angular/router';
import { AboutUs } from './about-us/about-us';

export const routes: Routes = [
    {
        path: '',
        loadChildren: () => import('./home/home.routes')
    },
    {
        path: 'nosotros',
        component: AboutUs
    },
    {
        path: 'products',
        loadChildren: () => import('./products/features/product-shell/product.route')
    },
    {
        path: 'cart',
        loadChildren: () => import('./cart/cart.routes')
    },
    {
        path: 'payment',
        loadChildren: () => import('./payment/payment.routes')
    },
    {
        path: 'shipping',
        loadChildren: () => import('./shipping/shipping.routes')
    },
    {
        path: '**',
        redirectTo: ''
    }
];
