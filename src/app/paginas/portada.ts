import { afterNextRender, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PRODUCTOS } from '../../api/datos';
import { marcarListo } from '../bench';
import { PrecioPipe } from '../precio';

@Component({
  selector: 'app-portada',
  imports: [RouterLink, PrecioPipe],
  template: `
    <h1>Café y cerámica, hechos a mano</h1>
    <div class="tarjetas" data-qa="portada">
      @for (p of productos; track p.id) {
        <article>
          <a [routerLink]="['/producto', p.id]">
            <img
              [src]="p.imagen"
              [alt]="p.nombre"
              width="160"
              height="160"
            />
            <span>{{ p.nombre }}</span>
          </a>
          <strong>{{ p.precio | precio }}</strong>
        </article>
      }
    </div>
  `,
})
export class Portada {
  protected readonly productos = PRODUCTOS;

  constructor() {
    afterNextRender(marcarListo);
  }
}
