import { Routes } from "@angular/router";

export default [
    {
        path: '',
        loadComponent: () => import('./shipping')
    }
] as Routes;