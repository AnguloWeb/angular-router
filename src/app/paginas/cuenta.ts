import {
  afterNextRender,
  Component,
  DestroyRef,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';
import {
  BarController,
  BarElement,
  CategoryScale,
  Chart,
  LinearScale,
  Tooltip,
} from 'chart.js';
import { PrecioPipe } from '../precio';
import { Sesion } from '../sesion';

Chart.register(
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
);

/** Pedidos de prueba del último año (mes, total). */
const PEDIDOS = [
  { fecha: '2026-01-14', total: 80000 },
  { fecha: '2026-02-03', total: 38000 },
  { fecha: '2026-03-22', total: 167000 },
  { fecha: '2026-05-09', total: 42000 },
  { fecha: '2026-06-30', total: 98000 },
  { fecha: '2026-08-11', total: 56000 },
  { fecha: '2026-09-02', total: 129000 },
  { fecha: '2026-10-19', total: 84000 },
  { fecha: '2026-11-27', total: 42000 },
  { fecha: '2026-12-08', total: 145000 },
];

@Component({
  selector: 'app-cuenta',
  imports: [PrecioPipe],
  template: `
    <h1>Hola, {{ sesion.usuario() }}</h1>
    <section class="cuenta">
      <figure class="grafico" data-qa="grafico">
        <canvas #lienzo aria-label="Compras por mes"></canvas>
      </figure>
      <ul class="pedidos">
        @for (p of pedidos; track p.fecha) {
          <li>
            <time>{{ p.fecha }}</time>
            <span class="monto">{{ p.total | precio }}</span>
          </li>
        }
      </ul>
    </section>
  `,
})
export default class Cuenta {
  protected readonly sesion = inject(Sesion);
  protected readonly pedidos = [...PEDIDOS].reverse();
  private readonly lienzo =
    viewChild.required<ElementRef<HTMLCanvasElement>>('lienzo');

  constructor() {
    const destruir = inject(DestroyRef);
    afterNextRender(() => {
      const meses = Array.from({ length: 12 }, (_, i) =>
        new Date(2026, i).toLocaleString('es', { month: 'short' }),
      );
      const porMes = meses.map((_, i) =>
        PEDIDOS.filter((p) => new Date(p.fecha).getMonth() === i).reduce(
          (s, p) => s + p.total,
          0,
        ),
      );
      const grafico = new Chart(this.lienzo().nativeElement, {
        type: 'bar',
        data: {
          labels: meses,
          datasets: [{ data: porMes, backgroundColor: '#e7ae83' }],
        },
        options: {
          animation: false,
          maintainAspectRatio: false,
          scales: {
            x: { ticks: { color: '#9a968c' }, grid: { display: false } },
            y: { ticks: { color: '#9a968c' }, grid: { color: '#22262e' } },
          },
        },
      });
      destruir.onDestroy(() => grafico.destroy());
    });
  }
}
