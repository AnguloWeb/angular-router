# El router moderno de Angular

El código del video **El router moderno de Angular 22** del canal: la tienda Café & Barro, con `loadComponent`, el `:id` como `input()`, guards y resolvers como funciones, outlets con nombre y la navegación como signals.

▶ Video: https://youtu.be/ANJtajDjxsY

Angular 22, componentes standalone, sin zone.js y código formateado con Prettier.

## Qué hay aquí

| Archivo | Qué muestra |
|---|---|
| `src/app/app.routes.ts` | Las rutas: `loadComponent`, `title` con resolver, `redirectTo` como función, `providers` + `resolve` en el pedido, el carrito en el outlet `lateral` y `canActivate` en la cuenta |
| `src/app/app.config.ts` | `provideRouter` con `withComponentInputBinding`, `withPreloading`, `withViewTransitions` y `withInMemoryScrolling` |
| `src/app/app.ts` | La barra de carga con `currentNavigation()`, los íconos marcados con `isActive()` y el `<router-outlet name="lateral">` con `routerOutletData` |
| `src/app/paginas/producto.ts` | El `:id` como `input()` y un `httpResource`: la página cambia al ir a un producto recomendado |
| `src/app/variantes/producto.snapshot.ts` | La versión de antes: el `:id` del snapshot en `ngOnInit` (la URL cambia y la página no) |
| `src/app/guards.ts` | `conSesion`: un `CanActivateFn` que devuelve un `RedirectCommand` a ingresar |
| `src/app/checkout.ts` | Un servicio que provee la ruta del pedido; su resolver lo pide con `inject()` |
| `src/app/paginas/carrito-panel.ts` | El panel lateral: `ROUTER_OUTLET_DATA`, y cómo se cierra con `outlets` en `routerLink` |
| `src/app/paginas/cuenta.ts` | La página pesada, con un gráfico (Chart.js): solo se descarga aparte con `loadComponent` |

Las variantes del video se compilan con `fileReplacements` sobre `src/app/app.routes.ts`:

- `inmediata`: las mismas rutas con `component`, para comparar el JavaScript inicial con el de `loadComponent`.
- `snapshot`: la página del producto de antes, con el error del comienzo del video.

## Cómo correrlo

Necesitas Node.js 24.15 o más nuevo (el que pide Angular CLI 22.3).

```bash
npm install
npx ng serve                                # http://localhost:4200
npx ng build                                # la app, con loadComponent
npx ng build --configuration inmediata      # todas las páginas en el JavaScript inicial
npx ng build --configuration snapshot       # la página del producto que no cambia
```

## Licencia

MIT. Úsalo, cópialo y adáptalo para tus proyectos.
