import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { map } from 'rxjs';
import type { Producto } from '../api/datos';
import { API_URL } from './api';

/** El título de la pestaña con el nombre del producto. */
export const tituloProducto: ResolveFn<string> = (ruta) =>
  inject(HttpClient)
    .get<Producto>(`${inject(API_URL)}/productos/${ruta.params['id']}.json`)
    .pipe(map((p) => `${p.nombre} · Café & Barro`));
