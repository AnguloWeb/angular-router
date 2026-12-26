import { inject } from '@angular/core';
import { Routes } from '@angular/router';
import { Checkout } from '../checkout';
import { conSesion } from '../guards';
import { Portada } from '../paginas/portada';
import { tituloProducto } from '../titulos';

/**
 * Las rutas de app.routes.ts con la página del producto de antes
 * (configuración `snapshot`): lee el :id del snapshot en ngOnInit.
 */
export const routes: Routes = [
  { path: '', component: Portada, title: 'Café & Barro' },
  {
    path: 'producto/:id',
    loadComponent: () => import('./producto.snapshot'),
    title: tituloProducto,
  },
  // La dirección vieja, en plural, con el mismo id.
  {
    path: 'productos/:id',
    redirectTo: ({ params }) => `/producto/${params['id']}`,
  },
  {
    path: 'pedido',
    loadComponent: () => import('../paginas/pedido'),
    // Un inyector para esta sección: su resolver también lo ve.
    providers: [Checkout],
    resolve: { envio: () => inject(Checkout).envio() },
    title: 'Tu pedido',
  },
  {
    path: 'carrito',
    outlet: 'lateral',
    loadComponent: () => import('../paginas/carrito-panel'),
  },
  {
    path: 'cuenta',
    canActivate: [conSesion],
    loadComponent: () => import('../paginas/cuenta'),
    title: 'Tu cuenta',
  },
  {
    path: 'ingresar',
    loadComponent: () => import('../paginas/ingresar'),
    title: 'Ingresar',
  },
  {
    path: 'ayuda',
    loadComponent: () => import('../paginas/ayuda'),
    title: 'Ayuda',
  },
  { path: '**', redirectTo: '' },
];
