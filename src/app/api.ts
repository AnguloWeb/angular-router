import { InjectionToken } from '@angular/core';

/** URL base de la API: un token con factory (provisto en root y tree-shakeable). */
export const API_URL = new InjectionToken<string>('API_URL', {
  factory: () => '/api',
});
