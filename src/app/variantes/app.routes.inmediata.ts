import { inject } from '@angular/core';
import { Routes } from '@angular/router';
import { Checkout } from '../checkout';
import { conSesion } from '../guards';
import Ayuda from '../paginas/ayuda';
import CarritoPanel from '../paginas/carrito-panel';
import Cuenta from '../paginas/cuenta';
import Ingresar from '../paginas/ingresar';
import Pedido from '../paginas/pedido';
import { Portada } from '../paginas/portada';
import ProductoPagina from '../paginas/producto';
import { tituloProducto } from '../titulos';

/**
 * Las mismas rutas de app.routes.ts, pero todas con `component`
 * (configuración `inmediata`): cada página va en el JavaScript inicial.
 */
export const routes: Routes = [
  { path: '', component: Portada, title: 'Café & Barro' },
  {
    path: 'producto/:id',
    component: ProductoPagina,
    title: tituloProducto,
  },
  {
    path: 'productos/:id',
    redirectTo: ({ params }) => `/producto/${params['id']}`,
  },
  {
    path: 'pedido',
    component: Pedido,
    providers: [Checkout],
    resolve: { envio: () => inject(Checkout).envio() },
    title: 'Tu pedido',
  },
  { path: 'carrito', outlet: 'lateral', component: CarritoPanel },
  {
    path: 'cuenta',
    canActivate: [conSesion],
    component: Cuenta,
    title: 'Tu cuenta',
  },
  { path: 'ingresar', component: Ingresar, title: 'Ingresar' },
  { path: 'ayuda', component: Ayuda, title: 'Ayuda' },
  { path: '**', redirectTo: '' },
];
