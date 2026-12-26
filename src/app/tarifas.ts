import { inject, Service } from '@angular/core';
import { API_URL } from './api';

/** Tarifas de envío (en la app real vendrían de `${API_URL}/tarifas`). */
@Service()
export class Tarifas {
  readonly url = `${inject(API_URL)}/tarifas`;
  readonly base = 8000;
  readonly porProducto = 2500;
}
