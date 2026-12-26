import { Component, computed, inject, input } from '@angular/core';
import { Carrito } from '../carrito';
import { Icono } from '../icono';
import { LineaPedido } from '../linea-pedido';
import { PrecioPipe } from '../precio';

@Component({
  selector: 'app-pedido',
  imports: [Icono, LineaPedido, PrecioPipe],
  template: `
    <ol class="pasos" aria-label="Pasos">
      <li class="activo"><app-icono nombre="carrito" /></li>
      <li class="sep" aria-hidden="true"></li>
      <li><app-icono nombre="pago" /></li>
    </ol>
    <h1>Tu pedido</h1>
    <ul class="lineas" data-qa="productos">
      @for (linea of lineas(); track linea.id) {
        <li>
          <app-linea-pedido [id]="linea.id" [cantidad]="linea.cantidad" />
        </li>
      }
    </ul>
    <div class="fila-envio" data-qa="envio">
      <app-icono nombre="envio" />
      <span class="monto">{{ envio() | precio }}</span>
    </div>
    <div class="acciones">
      <button type="button" class="primario" data-qa="pagar">
        <app-icono nombre="pago" /> Pagar
      </button>
    </div>
  `,
})
export default class Pedido {
  protected readonly carrito = inject(Carrito);
  /** Lo calcula el resolver de la ruta, que pide Checkout con inject(). */
  readonly envio = input.required<number>();

  /** Los productos del carrito, agrupados: id y cuántos. */
  protected readonly lineas = computed(() => {
    const cantidades = new Map<number, number>();
    for (const id of this.carrito.items())
      cantidades.set(id, (cantidades.get(id) ?? 0) + 1);
    return [...cantidades].map(([id, cantidad]) => ({ id, cantidad }));
  });
}
