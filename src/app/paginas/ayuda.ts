import { Component } from '@angular/core';

@Component({
  selector: 'app-ayuda',
  template: `
    <h1>Ayuda</h1>
    <div class="preguntas" data-qa="ayuda">
      @for (p of preguntas; track p.pregunta) {
        <details>
          <summary>{{ p.pregunta }}</summary>
          <p>{{ p.respuesta }}</p>
        </details>
      }
    </div>
  `,
})
export default class Ayuda {
  protected readonly preguntas = [
    {
      pregunta: '¿Cuánto tarda el envío?',
      respuesta: 'Entre 2 y 5 días hábiles, según la dirección.',
    },
    {
      pregunta: '¿Puedo cambiar un producto?',
      respuesta: 'Sí, hasta 30 días después de recibirlo, sin usar.',
    },
    {
      pregunta: '¿Las tazas van al microondas?',
      respuesta: 'Sí: el esmalte es apto para microondas y lavaplatos.',
    },
    {
      pregunta: '¿Cómo muelo el café para la prensa?',
      respuesta: 'Grueso, como sal marina; más fino deja borra en la taza.',
    },
  ];
}
