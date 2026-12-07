// Misma lógica que la página web para calcular el plazo en meses.
const ESPECIALES = {
  0: 'cero', 1: 'un', 2: 'dos', 3: 'tres', 4: 'cuatro', 5: 'cinco', 6: 'seis', 7: 'siete', 8: 'ocho', 9: 'nueve',
  10: 'diez', 11: 'once', 12: 'doce', 13: 'trece', 14: 'catorce', 15: 'quince', 16: 'dieciséis',
  17: 'diecisiete', 18: 'dieciocho', 19: 'diecinueve', 20: 'veinte', 21: 'veintiún', 22: 'veintidós',
  23: 'veintitrés', 24: 'veinticuatro', 25: 'veinticinco', 26: 'veintiséis', 27: 'veintisiete',
  28: 'veintiocho', 29: 'veintinueve'
};
const DECENAS = ['', '', '', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];

export function numeroALetras(n) {
  if (n in ESPECIALES) return ESPECIALES[n];
  if (n < 100) {
    const d = Math.floor(n / 10);
    const u = n % 10;
    return u === 0 ? DECENAS[d] : `${DECENAS[d]} y ${ESPECIALES[u]}`;
  }
  if (n === 100) return 'cien';
  if (n < 200) return `ciento ${numeroALetras(n - 100)}`;
  return String(n);
}

const aFecha = (iso) => {
  const [anio, mes, dia] = iso.split('-').map(Number);
  return new Date(anio, mes - 1, dia);
};

export function aISO(fecha) {
  const p = (n) => String(n).padStart(2, '0');
  return `${fecha.getFullYear()}-${p(fecha.getMonth() + 1)}-${p(fecha.getDate())}`;
}

export function formatearFecha(iso) {
  if (!iso) return '';
  const [anio, mes, dia] = String(iso).slice(0, 10).split('-');
  return `${dia}/${mes}/${anio}`;
}

// Devuelve { texto, numero, error }
export function calcularPlazo(inicioISO, finISO) {
  if (!inicioISO || !finISO) return { texto: '', numero: '', error: false };

  const inicio = aFecha(inicioISO);
  const fin = aFecha(finISO);
  if (fin <= inicio) return { texto: '', numero: '', error: true };

  // Detecta plazos inclusivos exactos (ej: 01/01 al 31/12 = 12 meses)
  const finMasUnDia = new Date(fin);
  finMasUnDia.setDate(finMasUnDia.getDate() + 1);

  let totalMeses;
  let diasRestantes;

  if (finMasUnDia.getDate() === inicio.getDate()) {
    totalMeses =
      (finMasUnDia.getFullYear() - inicio.getFullYear()) * 12 + (finMasUnDia.getMonth() - inicio.getMonth());
    diasRestantes = 0;
  } else {
    totalMeses = (fin.getFullYear() - inicio.getFullYear()) * 12 + (fin.getMonth() - inicio.getMonth());
    diasRestantes = fin.getDate() - inicio.getDate();
    if (diasRestantes < 0) {
      totalMeses -= 1;
      diasRestantes += new Date(fin.getFullYear(), fin.getMonth(), 0).getDate();
    }
  }

  const mes = totalMeses === 1 ? 'mes' : 'meses';
  const dia = diasRestantes === 1 ? 'día' : 'días';
  let texto;
  if (diasRestantes === 0) texto = `${totalMeses} ${mes} (${numeroALetras(totalMeses)} ${mes})`;
  else if (totalMeses === 0) texto = `${diasRestantes} ${dia}`;
  else texto = `${totalMeses} ${mes} y ${diasRestantes} ${dia} (${numeroALetras(totalMeses)} ${mes})`;

  return { texto, numero: String(totalMeses), error: false };
}
