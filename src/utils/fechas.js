export function numeroALetras(n) {
  const especiales = {
    0: 'cero', 1: 'un', 2: 'dos', 3: 'tres', 4: 'cuatro',
    5: 'cinco', 6: 'seis', 7: 'siete', 8: 'ocho', 9: 'nueve',
    10: 'diez', 11: 'once', 12: 'doce', 13: 'trece', 14: 'catorce',
    15: 'quince', 16: 'dieciséis', 17: 'diecisiete', 18: 'dieciocho', 19: 'diecinueve',
    20: 'veinte', 21: 'veintiún', 22: 'veintidós', 23: 'veintitrés', 24: 'veinticuatro',
    25: 'veinticinco', 26: 'veintiséis', 27: 'veintisiete', 28: 'veintiocho', 29: 'veintinueve',
  };
  const decenas = [
    '', '', '', 'treinta', 'cuarenta', 'cincuenta',
    'sesenta', 'setenta', 'ochenta', 'noventa',
  ];

  if (n in especiales) return especiales[n];
  if (n < 100) {
    const d = Math.floor(n / 10);
    const u = n % 10;
    return u === 0 ? decenas[d] : `${decenas[d]} y ${especiales[u]}`;
  }
  if (n === 100) return 'cien';
  if (n < 200) return `ciento ${numeroALetras(n - 100)}`;
  return String(n);
}

// Formatea automáticamente mientras el usuario escribe números: 01012026 -> 01/01/2026
export function formatearInputFecha(texto) {
  const soloNumeros = texto.replace(/\D/g, '').slice(0, 8);
  if (soloNumeros.length <= 2) return soloNumeros;
  if (soloNumeros.length <= 4) return `${soloNumeros.slice(0, 2)}/${soloNumeros.slice(2)}`;
  return `${soloNumeros.slice(0, 2)}/${soloNumeros.slice(2, 4)}/${soloNumeros.slice(4)}`;
}

// Convierte DD/MM/AAAA a YYYY-MM-DD (formato que espera el backend)
export function ddmmaaaaAIso(fechaStr) {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(fechaStr);
  if (!match) return '';
  const [, dd, mm, yyyy] = match;
  const d = Number(dd);
  const m = Number(mm);
  const y = Number(yyyy);
  const test = new Date(y, m - 1, d);
  if (test.getFullYear() !== y || test.getMonth() !== m - 1 || test.getDate() !== d) {
    return '';
  }
  return `${yyyy}-${mm}-${dd}`;
}

export function formatearIsoADdmmaaaa(iso) {
  if (!iso) return '-';
  const [anio, mes, dia] = String(iso).slice(0, 10).split('-');
  return `${dia}/${mes}/${anio}`;
}

export function calcularPlazoEnMeses(inicioIso, finIso) {
  if (!inicioIso || !finIso) {
    return { valido: true, error: false, plazoMeses: '', plazoMesesNumero: '' };
  }

  const inicio = new Date(`${inicioIso}T00:00:00`);
  const fin = new Date(`${finIso}T00:00:00`);

  if (fin <= inicio) {
    return { valido: false, error: true, plazoMeses: '', plazoMesesNumero: '' };
  }

  const finMasUnDia = new Date(fin);
  finMasUnDia.setDate(finMasUnDia.getDate() + 1);

  let totalMeses;
  let diasRestantes;

  if (finMasUnDia.getDate() === inicio.getDate()) {
    totalMeses =
      (finMasUnDia.getFullYear() - inicio.getFullYear()) * 12 +
      (finMasUnDia.getMonth() - inicio.getMonth());
    diasRestantes = 0;
  } else {
    totalMeses =
      (fin.getFullYear() - inicio.getFullYear()) * 12 +
      (fin.getMonth() - inicio.getMonth());
    diasRestantes = fin.getDate() - inicio.getDate();

    if (diasRestantes < 0) {
      totalMeses -= 1;
      const diasMesAnterior = new Date(fin.getFullYear(), fin.getMonth(), 0).getDate();
      diasRestantes += diasMesAnterior;
    }
  }

  const etiquetaMes = totalMeses === 1 ? 'mes' : 'meses';
  const etiquetaDia = diasRestantes === 1 ? 'día' : 'días';

  let plazoMeses = '';
  if (diasRestantes === 0) {
    plazoMeses = `${totalMeses} ${etiquetaMes} (${numeroALetras(totalMeses)} ${etiquetaMes})`;
  } else if (totalMeses === 0) {
    plazoMeses = `${diasRestantes} ${etiquetaDia}`;
  } else {
    plazoMeses = `${totalMeses} ${etiquetaMes} y ${diasRestantes} ${etiquetaDia} (${numeroALetras(totalMeses)} ${etiquetaMes})`;
  }

  return {
    valido: true,
    error: false,
    plazoMeses,
    plazoMesesNumero: String(totalMeses),
  };
}