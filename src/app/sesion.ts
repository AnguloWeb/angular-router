import { computed, inject, Service, signal } from '@angular/core';
import { Almacen } from './almacen';

/** La sesión del cliente (de prueba: se guarda en el navegador). */
@Service()
export class Sesion {
  private readonly almacen = inject(Almacen);
  readonly usuario = signal(this.almacen.leer('sesion'));
  readonly activa = computed(() => this.usuario() !== null);

  ingresar(correo: string) {
    this.usuario.set(correo);
    this.almacen.guardar('sesion', correo);
  }
}
