import { httpResource } from '@angular/common/http';
import { Component, inject, input, numberAttribute } from '@angular/core';
import type { Producto } from '../../api/datos';
import { API_URL } from '../api';
import { Detalle } from '../detalle';
import { Recomendados } from '../recomendados';

@Component({
  selector: 'app-producto',
  imports: [Detalle, Recomendados],
  template: `
    @if (producto.value(); as p) {
      <app-detalle [producto]="p" />
      <app-recomendados [actual]="p.id" />
    } @else if (producto.error()) {
      <p>No encontramos ese producto.</p>
    } @else {
      <p class="cargando">Cargando…</p>
    }
  `,
})
export default class ProductoPagina {
  private readonly api = inject(API_URL);
  /** El :id de la ruta, como input (withComponentInputBinding). */
  readonly id = input.required({ transform: numberAttribute });
  protected readonly producto = httpResource<Producto>(
    () => `${this.api}/productos/${this.id()}.json`,
  );
}
