import { Component, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Icono } from '../icono';
import { Sesion } from '../sesion';

@Component({
  selector: 'app-ingresar',
  imports: [Icono],
  template: `
    <form class="ingresar" data-qa="ingresar" (submit)="ingresar($event)">
      <app-icono nombre="cuenta" class="grande" />
      <label>
        Correo
        <input
          type="email"
          autocomplete="email"
          [value]="correo()"
          (input)="correo.set($any($event.target).value)"
        />
      </label>
      <label>
        Contraseña
        <input type="password" autocomplete="current-password" />
      </label>
      <button type="submit" class="primario" data-qa="entrar">
        Ingresar
      </button>
    </form>
  `,
})
export default class Ingresar {
  private readonly sesion = inject(Sesion);
  private readonly router = inject(Router);
  /** ?volver=/cuenta, del guard: también llega como input. */
  readonly volver = input('/');
  protected readonly correo = signal('');

  ingresar(evento: Event) {
    evento.preventDefault();
    this.sesion.ingresar(this.correo() || 'cliente@correo.com');
    this.router.navigateByUrl(this.volver());
  }
}
