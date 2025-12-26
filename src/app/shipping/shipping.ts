import { Component, inject } from '@angular/core';
import { CartStateService } from '../shared/data-access/cart-state.service';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-shipping',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './shipping.html'
})
export default class Shipping {
  cartState = inject(CartStateService).state;


}
