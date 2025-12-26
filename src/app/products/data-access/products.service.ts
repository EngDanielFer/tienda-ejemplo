import { Injectable } from "@angular/core";
import { BaseHttpService } from "../../shared/data-access/base-http.service";
import { Observable, map } from "rxjs";
import { Product } from "../../shared/interfaces/product.interface";

const LIMIT = 8;

@Injectable({ providedIn: 'root' })
export class ProductsService extends BaseHttpService {

    // private http = inject(HttpClient);

    getProducts(page:number): Observable<{ products: Product[], total: number }> {
        return this.http.get<Product[]>(`${this.apiUrl}/products`).pipe(
            map((allProducts) => {
                const start = (page - 1) * LIMIT;
                const end = start + LIMIT;
                return {
                    products: allProducts.slice(start, end),
                    total: allProducts.length
                }
            })
        );
    }

    getProduct(id: string): Observable<Product> {
        return this.http.get<Product>(`${this.apiUrl}/products/${id}`);
    }
}