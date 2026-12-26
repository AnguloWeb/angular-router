import { computed, inject, Injectable } from '@angular/core';
import { Carrito } from './carrito';
import { Tarifas } from './tarifas';

/**
 * Estado del checkout: lo provee la ruta del pedido (`providers`), así que
 * vive en el inyector de esa sección, y su resolver también lo ve.
 */
@Injectable()
export class Checkout {
  private readonly carrito = inject(Carrito);
  private readonly tarifas = inject(Tarifas);

  readonly envio = computed(() => {
    const productos = this.carrito.cantidad();
    if (productos === 0) return 0;
    return this.tarifas.base + this.tarifas.porProducto * productos;
  });
}
