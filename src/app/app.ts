import { Component, inject } from '@angular/core';
import {
  isActive,
  Router,
  RouterLink,
  RouterOutlet,
} from '@angular/router';
import { Carrito } from './carrito';
import { Icono } from './icono';
import type { DatosLateral } from './paginas/carrito-panel';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, Icono],
  template: `
    @if (router.currentNavigation()) {
      <div class="barra-carga" data-qa="cargando"></div>
    }
    <header>
      <a routerLink="/" class="marca">Café &amp; Barro</a>
      <nav>
        <a
          routerLink="/ayuda"
          aria-label="Ayuda"
          data-qa="ayuda-link"
          [class.activo]="enAyuda()"
        >
          <app-icono nombre="ayuda" />
        </a>
        <a
          routerLink="/cuenta"
          aria-label="Cuenta"
          data-qa="cuenta"
          [class.activo]="enCuenta()"
        >
          <app-icono nombre="cuenta" />
        </a>
        <a
          class="carrito"
          data-qa="carrito"
          [attr.aria-label]="'Carrito: ' + carrito.cantidad()"
          [routerLink]="[{ outlets: { lateral: ['carrito'] } }]"
        >
          <app-icono nombre="carrito" />
          <span class="contador">{{ carrito.cantidad() }}</span>
        </a>
      </nav>
    </header>
    <main><router-outlet /></main>
    <router-outlet name="lateral" [routerOutletData]="lateral" />
  `,
})
export class App {
  protected readonly router = inject(Router);
  protected readonly carrito = inject(Carrito);
  protected readonly enCuenta = isActive('/cuenta', this.router);
  protected readonly enAyuda = isActive('/ayuda', this.router);
  protected readonly lateral: DatosLateral = { envioGratisDesde: 150000 };
}
