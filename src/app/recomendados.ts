import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PRODUCTOS } from '../api/datos';
import { PrecioPipe } from './precio';

/** Otros productos de la tienda, con enlace a su página. */
@Component({
  selector: 'app-recomendados',
  imports: [RouterLink, PrecioPipe],
  template: `
    <h2>También te puede gustar</h2>
    <div class="tarjetas recomendados" data-qa="recomendados">
      @for (p of otros(); track p.id) {
        <article>
          <a
            [routerLink]="['/producto', p.id]"
            [attr.data-qa]="'recomendado-' + p.id"
          >
            <img
              [src]="p.imagen"
              [alt]="p.nombre"
              width="120"
              height="120"
            />
            <span>{{ p.nombre }}</span>
          </a>
          <strong>{{ p.precio | precio }}</strong>
        </article>
      }
    </div>
  `,
})
export class Recomendados {
  readonly actual = input.required<number>();
  protected readonly otros = computed(() =>
    PRODUCTOS.filter((p) => p.id !== this.actual()).slice(0, 3),
  );
}
