import { Component, computed, inject, Signal } from '@angular/core';
import { ROUTER_OUTLET_DATA, RouterLink } from '@angular/router';
import { PRODUCTOS } from '../../api/datos';
import { Carrito } from '../carrito';
import { Icono } from '../icono';
import { LineaPedido } from '../linea-pedido';
import { PrecioPipe } from '../precio';

/** Lo que el encabezado le pasa al outlet lateral (routerOutletData). */
export type DatosLateral = { envioGratisDesde: number };

/** El carrito como panel lateral: se dibuja en <router-outlet name="lateral">. */
@Component({
  selector: 'app-carrito-panel',
  imports: [RouterLink, Icono, LineaPedido, PrecioPipe],
  host: { class: 'panel-lateral', 'data-qa': 'panel-carrito' },
  template: `
    <header>
      <app-icono nombre="carrito" />
      <span class="contador">{{ carrito.cantidad() }}</span>
      <a
        class="cerrar"
        aria-label="Cerrar"
        data-qa="cerrar-carrito"
        [routerLink]="['/', { outlets: { lateral: null } }]"
      >
        <app-icono nombre="cerrar" />
      </a>
    </header>
    <ul class="lineas">
      @for (linea of lineas(); track linea.id) {
        <li>
          <app-linea-pedido [id]="linea.id" [cantidad]="linea.cantidad" />
        </li>
      }
    </ul>
    <div class="envio-gratis" data-qa="envio-gratis">
      <app-icono nombre="envio" />
      <progress
        [max]="datos().envioGratisDesde"
        [value]="total()"
      ></progress>
      <span
        >{{ total() | precio }} /
        {{ datos().envioGratisDesde | precio }}</span
      >
    </div>
    <a
      class="boton primario"
      data-qa="ver-pedido"
      [routerLink]="[
        '/',
        { outlets: { primary: ['pedido'], lateral: null } },
      ]"
    >
      <app-icono nombre="pago" /> Pedido
    </a>
  `,
})
export default class CarritoPanel {
  protected readonly carrito = inject(Carrito);
  protected readonly datos = inject(
    ROUTER_OUTLET_DATA,
  ) as Signal<DatosLateral>;

  protected readonly total = computed(() =>
    this.carrito
      .items()
      .reduce(
        (s, id) => s + (PRODUCTOS.find((p) => p.id === id)?.precio ?? 0),
        0,
      ),
  );

  protected readonly lineas = computed(() => {
    const cantidades = new Map<number, number>();
    for (const id of this.carrito.items())
      cantidades.set(id, (cantidades.get(id) ?? 0) + 1);
    return [...cantidades].map(([id, cantidad]) => ({ id, cantidad }));
  });
}
