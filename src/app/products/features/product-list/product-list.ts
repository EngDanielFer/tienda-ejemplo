import { Component, inject } from '@angular/core';
import { ProductsStateService } from '../../data-access/products-state.service';
import { ProductCard } from '../../ui/product-card/product-card';
import { CartStateService } from '../../../shared/data-access/cart-state.service';
import { Product } from '../../../shared/interfaces/product.interface';
import { Paginator } from '../../ui/paginator/paginator';
// import { ProductsService } from '../../data-access/products.service';

@Component({
  selector: 'app-product-list',
  imports: [ProductCard, Paginator],
  templateUrl: './product-list.html',
  styles: ``,
  // providers: [ProductsService]
  providers: [ProductsStateService]
})
export default class ProductList {
  // private productsService = inject(ProductsService);

  // constructor() {
  //   this.productsService.getProducts().subscribe((products) => {
  //     console.log(products);
  //   });
  // }
  productsState = inject(ProductsStateService);
  cartState = inject(CartStateService).state;

  changePage(page: number) {
    // const page = this.productsState.state.page() + 1;
    this.productsState.setPage(page);
  }

  addToCart(product: Product) {
    this.cartState.add({
      product,
      quantity: 1
    });
  }
}
