import { Component, inject, input, signal } from '@angular/core';
import type { Producto } from '../api/datos';
import { Carrito } from './carrito';
import { Icono } from './icono';
import { PrecioPipe } from './precio';

@Component({
  selector: 'app-detalle',
  imports: [Icono, PrecioPipe],
  template: `
    <section class="detalle">
      <img
        [src]="producto().imagen"
        [alt]="producto().nombre"
        width="600"
        height="600"
      />
      <div class="info">
        <h1>{{ producto().nombre }}</h1>
        <p class="precio">{{ producto().precio | precio }}</p>
        <p>{{ producto().descripcion }}</p>
        <div class="tallas">
          @for (t of producto().tallas; track t) {
            <button
              type="button"
              [class.activa]="t === talla()"
              (click)="talla.set(t)"
            >
              {{ t }}
            </button>
          }
        </div>
        <button
          type="button"
          class="agregar"
          data-qa="agregar"
          (click)="carrito.agregar(producto().id)"
        >
          <app-icono nombre="carrito" /> Agregar
        </button>
        <h2>Detalles</h2>
        <ul class="caracteristicas">
          <li>Envío gratis desde $150.000</li>
          <li>Cambios hasta 30 días después de recibirlo</li>
          <li>Hecho a mano por artesanos locales</li>
          <li>Empaque reciclable, sin plástico</li>
        </ul>
      </div>
    </section>
  `,
})
export class Detalle {
  readonly producto = input.required<Producto>();
  protected readonly carrito = inject(Carrito);
  protected readonly talla = signal('');
}
