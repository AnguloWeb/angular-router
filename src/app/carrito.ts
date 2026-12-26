import { computed, inject, Service, signal } from '@angular/core';
import { Almacen } from './almacen';

@Service()
export class Carrito {
  private readonly almacen = inject(Almacen);
  readonly items = signal<number[]>(
    JSON.parse(this.almacen.leer('carrito') ?? '[]'),
  );
  readonly cantidad = computed(() => this.items().length);

  agregar(id: number) {
    this.items.update((items) => [...items, id]);
    this.almacen.guardar('carrito', JSON.stringify(this.items()));
  }

  quitar(id: number) {
    this.items.update((items) => items.filter((i) => i !== id));
    this.almacen.guardar('carrito', JSON.stringify(this.items()));
  }
}
