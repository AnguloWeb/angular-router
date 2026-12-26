import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import type { Producto } from '../../api/datos';
import { API_URL } from '../api';
import { Detalle } from '../detalle';
import { Recomendados } from '../recomendados';

/**
 * La versión de antes (configuración `snapshot`): lee el :id del snapshot en
 * ngOnInit. Al ir de /producto/1 a /producto/2 el router reutiliza este
 * componente, ngOnInit no vuelve a correr y la página sigue igual.
 */
@Component({
  selector: 'app-producto',
  imports: [Detalle, Recomendados],
  template: `
    @if (producto(); as p) {
      <app-detalle [producto]="p" />
      <app-recomendados [actual]="p.id" />
    } @else {
      <p class="cargando">Cargando…</p>
    }
  `,
})
export default class ProductoPagina implements OnInit {
  private readonly ruta = inject(ActivatedRoute);
  private readonly http = inject(HttpClient);
  private readonly api = inject(API_URL);
  protected readonly producto = signal<Producto | undefined>(undefined);

  ngOnInit() {
    const id = this.ruta.snapshot.paramMap.get('id');
    this.http
      .get<Producto>(`${this.api}/productos/${id}.json`)
      .subscribe((p) => this.producto.set(p));
  }
}
