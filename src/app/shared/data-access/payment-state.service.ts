import { computed, Injectable, signal } from "@angular/core";

export interface PaymentData {
    nombres: string;
    apellidos: string;
    email: string;
    pais: string;
    region: string;
    ciudad: string;
    telefono: string;
    codigoPais: string;
    direccion: string;
    complementoDireccion?: string;
}

export interface PaymentState {
    data: PaymentData | null;
    isCompleted: boolean;
    costoEnvio: number;
}

@Injectable({
    providedIn: 'root'
})
export class PaymentStateService {
    
    private _state = signal<PaymentState>({
        data: null,
        isCompleted: false,
        costoEnvio: 0
    });

    state = this._state.asReadonly();

    nombreCompleto = computed(() => {
        const data = this._state().data;
        if (!data) return '';
        
        const complemento = data.complementoDireccion 
            ? `, ${data.complementoDireccion}` 
            : '';
        return `${data.direccion}${complemento}`;
    });

    telefonoCompleto = computed(() => {
        const data = this._state().data;
        return data ? `${data.codigoPais} ${data.telefono}` : '';
    });

    setPaymentData(data: PaymentData) {
        this._state.update(state => ({
            ...state,
            data,
            isCompleted: true
        }));
    }

    updateCostoEnvio(costo: number) {
        this._state.update(state => ({
            ...state,
            costoEnvio: costo
        }));
    }

    resetPaymentData() {
        this._state.set({
            data: null,
            isCompleted: false,
            costoEnvio: 0
        });
    }

    getPaymentData(): PaymentData | null {
        return this._state().data;
    }

    isPaymentCompleted(): boolean {
        return this._state().isCompleted;
    }

    getCostoEnvio(): number {
        return this._state().costoEnvio;
    }
}