import React from 'react';
import { Campo, Opciones, Seccion } from './ui';

export const PERSONA_VACIA = {
  nombre: '',
  apellido: '',
  cuit: '',
  ciudad: '',
  calle: '',
  numero: '',
  genero: '',
  calleInmueble: '',
  numeroInmueble: ''
};

export function validarPersona(d) {
  const obligatorios = [
    ['nombre', 'el nombre'],
    ['apellido', 'el apellido'],
    ['cuit', 'el CUIT'],
    ['ciudad', 'la ciudad'],
    ['calle', 'la calle del domicilio'],
    ['numero', 'el número del domicilio'],
    ['calleInmueble', 'la calle del local'],
    ['numeroInmueble', 'el número del local']
  ];
  for (const [campo, texto] of obligatorios) {
    if (!d[campo].trim()) return `Completá ${texto}.`;
  }
  if (!d.genero) return 'Elegí el género.';
  return '';
}

// Datos que se mandan al servidor (mismos nombres que en la página web)
export function datosPersona(d) {
  return {
    nombre: d.nombre.trim(),
    apellido: d.apellido.trim(),
    cuit: d.cuit.trim(),
    calle_comodatario: d.calle.trim(),
    numero_comodatario: d.numero.trim(),
    ciudad_comodatario: d.ciudad.trim(),
    genero: d.genero,
    calle_inmueble: d.calleInmueble.trim(),
    numero_inmueble: d.numeroInmueble.trim()
  };
}

export default function CamposPersona({ datos, setDatos }) {
  const cambiar = (campo) => (valor) => setDatos((previo) => ({ ...previo, [campo]: valor }));

  return (
    <>
      <Seccion>Datos del Comodatario</Seccion>
      <Campo label="Nombre:" value={datos.nombre} onChangeText={cambiar('nombre')} placeholder="Ej: María de los Ángeles" />
      <Campo label="Apellido:" value={datos.apellido} onChangeText={cambiar('apellido')} placeholder="Ej: Camacho" />
      <Campo
        label="CUIT:"
        value={datos.cuit}
        onChangeText={cambiar('cuit')}
        placeholder="Ej: 27-32986616-0"
        keyboardType="numbers-and-punctuation"
      />
      <Campo label="Ciudad / Provincia:" value={datos.ciudad} onChangeText={cambiar('ciudad')} placeholder="Ej: Neuquén" />
      <Campo label="Calle del domicilio:" value={datos.calle} onChangeText={cambiar('calle')} placeholder="Ej: Figueroa" />
      <Campo label="Número del domicilio:" value={datos.numero} onChangeText={cambiar('numero')} placeholder="Ej: 2062" />
      <Opciones
        leyenda="Género:"
        valor={datos.genero}
        onChange={cambiar('genero')}
        opciones={[
          { valor: 'Hombre', texto: 'Hombre' },
          { valor: 'Mujer', texto: 'Mujer' }
        ]}
      />

      <Seccion>Datos del Inmueble</Seccion>
      <Campo label="Calle del local:" value={datos.calleInmueble} onChangeText={cambiar('calleInmueble')} placeholder="Ej: Figueroa" />
      <Campo label="Número del local:" value={datos.numeroInmueble} onChangeText={cambiar('numeroInmueble')} placeholder="Ej: 2006" />
    </>
  );
}
