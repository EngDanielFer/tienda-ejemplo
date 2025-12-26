import { inject, Injectable, signal } from "@angular/core";
import { Product } from "../../shared/interfaces/product.interface";
import { signalSlice } from 'ngxtension/signal-slice'
import { ProductsService } from "./products.service";
import { catchError, map, of, startWith, Subject, switchMap } from "rxjs";

interface State {
    products: Product[];
    status: 'loading' | 'error' | 'success';
    page: number;
    pageSize: number;
    total: number;
}

@Injectable()
export class ProductsStateService {
    private productsService = inject(ProductsService);

    private initialState: State = {
        products: [],
        status: 'loading' as const,
        page: 1,
        pageSize: 8,
        total: 0
    };

    private changePage$ = new Subject<number>();

    // private allProducts = signal<Product[]>([]);

    private loadProducts$ = this.changePage$.pipe(
        startWith(1),
        switchMap((page) => this.productsService.getProducts(page).pipe(
            map((resp) => ({
                products: resp.products,
                total: resp.total,
                page,
                status: 'success' as const
            }))
        )),
        // map((products) => ({ products, status: 'success' as const })),
        catchError(() => 
            of({
                products: [],
                total: 0,
                page: 1,
                status: 'error' as const
            }),
        )
    );

    // Página actual
    // page = signal(1);

    // pageSize = 4;

    // state = {
    //     products: () => {
    //         const start = (this.page() - 1) * this.pageSize;
    //         const end = start + this.pageSize;
    //         return this.allProducts().slice(start, end);
    //     },
    //     total: () => this.allProducts().length,
    //     page: this.page
    // }

    // setPage(page: number) {
    //     this.page.set(page);
    // }

    // setProducts(products: Product[]) {
    //     this.allProducts.set(products);
    // }

    

    

    state = signalSlice({
        initialState: this.initialState,
        sources: [
            this.changePage$.pipe(
                map((page) => ({ page, status: 'loading' as const })),
            ),
            this.loadProducts$,
        ]
    });

    setPage(page: number) {
        this.changePage$.next(page);
    }
}