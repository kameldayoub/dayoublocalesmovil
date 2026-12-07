// Plano del edificio. Planta 1 = locales comerciales; Plantas 2 y 3 = departamentos.
const clausurado = (id) => ({ id, clausurado: true });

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
    locales: [{ id: 'Local 1' }, { id: 'Local 2' }, { id: 'Local 3' }, { id: 'Local 4' }, clausurado('Local 5')]
  },
  {
    piso: 3,
    tipo: 'residencial',
    nombre: 'Planta 3',
    locales: ['Local 1', 'Local 2', 'Local 3', 'Local 4', 'Local 5'].map(clausurado)
  }
];