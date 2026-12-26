import { Service } from '@angular/core';

/**
 * Dónde se guarda el carrito. La factory decide la implementación: en las
 * pruebas o en el servidor se puede proveer otra.
 */
@Service({ factory: () => new AlmacenLocal() })
export abstract class Almacen {
  abstract leer(clave: string): string | null;
  abstract guardar(clave: string, valor: string): void;
}

export class AlmacenLocal extends Almacen {
  leer(clave: string) {
    return localStorage.getItem(clave);
  }

  guardar(clave: string, valor: string) {
    localStorage.setItem(clave, valor);
  }
}
