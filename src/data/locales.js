// Plano del edificio.
// Planta 1: locales comerciales (de izquierda a derecha: 8, 2, 9 y 4).
// Planta 2: Departamentos 1 al 5. Planta 3: Departamentos 6 al 10.
// "etiqueta" es el texto corto que se ve en el botón; "id" es el nombre completo que se guarda.
const depto = (n, extra = {}) => ({ id: `Departamento ${n}`, etiqueta: `Depto ${n}`, ...extra });
const clausurado = { clausurado: true };

export const PLANTAS = [
  {
    piso: 1,
    tipo: 'comercial',
    nombre: 'Planta 1',
    locales: [
      { id: 'Local 8' },
      { id: 'Local 2', doble: true },
      { id: 'Local 9' },
      { id: 'Local 4', esquina: true }
    ]
  },
  {
    piso: 2,
    tipo: 'residencial',
    nombre: 'Planta 2',
    locales: [depto(1), depto(2), depto(3), depto(4), depto(5, clausurado)]
  },
  {
    piso: 3,
    tipo: 'residencial',
    nombre: 'Planta 3',
    locales: [6, 7, 8, 9, 10].map((n) => depto(n, clausurado))
  }
];
