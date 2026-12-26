import { httpResource } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
} from '@angular/core';
import type { Producto } from '../api/datos';
import { API_URL } from './api';
import { PrecioPipe } from './precio';

/** Una línea del pedido: el producto (de la API), cuántos y el subtotal. */
@Component({
  selector: 'app-linea-pedido',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PrecioPipe],
  template: `
    @if (producto.value(); as p) {
      <img [src]="p.imagen" alt="" width="64" height="64" />
      <span class="nombre">{{ p.nombre }}</span>
      <span class="cantidad">× {{ cantidad() }}</span>
      <span class="monto">{{ subtotal() | precio }}</span>
    }
  `,
})
export class LineaPedido {
  private readonly api = inject(API_URL);
  readonly id = input.required<number>();
  readonly cantidad = input.required<number>();
  protected readonly producto = httpResource<Producto>(
    () => `${this.api}/productos/${this.id()}.json`,
  );
  protected readonly subtotal = computed(
    () => (this.producto.value()?.precio ?? 0) * this.cantidad(),
  );
}
