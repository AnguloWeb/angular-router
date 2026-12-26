import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import {
  PreloadAllModules,
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withPreloading,
  withViewTransitions,
} from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      // El :id y los ?query llegan como inputs.
      withComponentInputBinding(),
      // Las páginas lazy se descargan en segundo plano, ya arrancada la app.
      withPreloading(PreloadAllModules),
      // El navegador anima el cambio de página (estable desde la 22.3).
      withViewTransitions(),
      // Al volver atrás, el scroll queda donde estaba.
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled' }),
    ),
    provideHttpClient(),
  ],
};
