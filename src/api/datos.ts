/** Datos de la API de prueba (los sirve server.ts con una latencia fija). */
export type Producto = {
  id: number;
  nombre: string;
  precio: number;
  descripcion: string;
  imagen: string;
  tallas: string[];
};

export type Resena = {
  autor: string;
  estrellas: number;
  fecha: string;
  texto: string;
};

export const PRODUCTOS: Producto[] = [
  {
    id: 1,
    nombre: 'Taza de cerámica artesanal',
    precio: 38000,
    descripcion:
      'Hecha a mano, esmaltada por dentro y apta para el lavaplatos.',
    imagen: '/img/taza.svg',
    tallas: ['250 ml', '350 ml', '450 ml'],
  },
  {
    id: 2,
    nombre: 'Molinillo de café manual',
    precio: 129000,
    descripcion: 'Muelas cónicas de acero y 18 niveles de molienda.',
    imagen: '/img/molinillo.svg',
    tallas: ['Único'],
  },
  {
    id: 3,
    nombre: 'Prensa francesa',
    precio: 89000,
    descripcion: 'Vidrio de borosilicato y filtro de doble malla.',
    imagen: '/img/prensa.svg',
    tallas: ['350 ml', '600 ml', '1 l'],
  },
  {
    id: 4,
    nombre: 'Café de origen, 500 g',
    precio: 42000,
    descripcion: 'Tostión media, notas de panela y cacao.',
    imagen: '/img/cafe.svg',
    tallas: ['Grano', 'Molido'],
  },
  {
    id: 5,
    nombre: 'Jarra para leche',
    precio: 56000,
    descripcion: 'Acero inoxidable, pico fino para arte latte.',
    imagen: '/img/jarra.svg',
    tallas: ['350 ml', '600 ml'],
  },
];

const TEXTOS = [
  '**Excelente.** La uso todas las mañanas y el esmalte sigue como nuevo.',
  'Llegó bien empacada y antes de lo esperado. *Muy recomendada.*',
  'Bonita, pero la de 250 ml se queda corta para un café con leche.',
  'El color es más oscuro que en la foto, pero **me gustó más así**.',
  'Mantiene el calor bastante bien. La compré para regalar y repetí.',
  'Buena calidad por el precio. El asa es *cómoda* incluso con guantes.',
  'Se ve artesanal de verdad: cada una es un poco distinta.',
  'Le faltaría una tapa, pero por lo demás **perfecta**.',
];

/** Reseñas de un producto (siempre las mismas para el mismo id). */
export const resenasDe = (id: number): Resena[] =>
  Array.from({ length: 8 }, (_, i) => ({
    autor: [
      'Ana',
      'Luis',
      'Marta',
      'Jorge',
      'Sofía',
      'Pedro',
      'Lina',
      'Raúl',
    ][(i + id) % 8],
    estrellas: 5 - ((i * 3 + id) % 3),
    fecha: `2026-1${(i + id) % 2}-${String(10 + i).padStart(2, '0')}`,
    texto: TEXTOS[(i + id) % TEXTOS.length],
  }));
