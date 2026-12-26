import { inject } from '@angular/core';
import { CanActivateFn, RedirectCommand, Router } from '@angular/router';
import { Sesion } from './sesion';

/** La cuenta solo se ve con sesión; si no, a ingresar (y de vuelta). */
export const conSesion: CanActivateFn = (_ruta, estado) => {
  if (inject(Sesion).activa()) return true;
  const ingresar = inject(Router).createUrlTree(['/ingresar'], {
    queryParams: { volver: estado.url },
  });
  return new RedirectCommand(ingresar);
};
