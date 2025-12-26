import { Component, inject } from '@angular/core';
import CartItem from './ui/cart-item/cart-item';
import { CartStateService } from '../shared/data-access/cart-state.service';
import { ProductItemCart } from '../shared/interfaces/product.interface';
import { CurrencyPipe } from '@angular/common';
import { Router } from '@angular/router';
import { DrawerService } from '../shared/data-access/drawer.service';

@Component({
  selector: 'app-cart',
  imports: [CartItem, CurrencyPipe],
  templateUrl: './cart.html',
  styles: ``
})
export default class Cart {
  cartState = inject(CartStateService).state;
  private dw = inject(DrawerService);

  constructor(
    private router: Router
  ) {}

  onRemove(id: number) {
    this.cartState.remove(id);
  }

  onIncrease(product: ProductItemCart) {
    this.cartState.update({
      product: product.product,
      quantity: product.quantity + 1
    });
  }

  onDecrease(product: ProductItemCart) {
    this.cartState.update({
      ...product,
      quantity: product.quantity - 1
    });
  }

  goToProducts() {
    this.dw.closeCartDrawer();
    this.router.navigate(['/products']);
  }

  goToPayment() {
    this.dw.closeCartDrawer();
    this.router.navigate(['./payment']);
  }
}
