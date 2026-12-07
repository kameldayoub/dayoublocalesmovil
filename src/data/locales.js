// Plano del edificio. Planta 1 = locales comerciales; Plantas 2 y 3 = departamentos.
const clausurado = (id) => ({ id, clausurado: true });

export const PLANTAS = [
  {
    piso: 1,
    tipo: 'comercial',
    nombre: 'Planta 1',
    locales: [
      { id: 'Local 1' },
      { id: 'Local 2', doble: true },
      { id: 'Local 3' },
      { id: 'Local 4', esquina: true }
    ]
  },
  {
    piso: 2,
    tipo: 'residencial',
    nombre: 'Planta 2',
    locales: [clausurado('Local 5'), { id: 'Local 6' }, { id: 'Local 7' }, { id: 'Local 8' }, { id: 'Local 9' }]
  },
  {
    piso: 3,
    tipo: 'residencial',
    nombre: 'Planta 3',
    locales: ['Local 10', 'Local 11', 'Local 12', 'Local 13', 'Local 14'].map(clausurado)
  }
];
