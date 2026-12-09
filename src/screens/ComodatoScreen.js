import React, { useMemo, useState } from 'react';
import { Text } from 'react-native';
import Pantalla from '../components/Pantalla';
import Plano from '../components/Plano';
import CampoFecha from '../components/CampoFecha';
import CamposPersona, { PERSONA_VACIA, datosPersona, validarPersona } from '../components/CamposPersona';
import ResultadoPdf from '../components/ResultadoPdf';
import { Boton, Campo, Mensaje, Seccion, Tarjeta } from '../components/ui';
import { useAuth } from '../auth';
import { generarPdf } from '../api';
import { guardarPdf } from '../pdf';
import { calcularPlazo } from '../utils/plazo';
import { colores, fuentes } from '../theme';

export default function ComodatoScreen() {
  const { clave, salir } = useAuth();
  const [seleccion, setSeleccion] = useState({ local: '', tipo: 'comercial', piso: 1 });
  const [persona, setPersona] = useState(PERSONA_VACIA);
  const [inicio, setInicio] = useState('');
  const [fin, setFin] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);
  const [resultado, setResultado] = useState(null);

  const plazo = useMemo(() => calcularPlazo(inicio, fin), [inicio, fin]);

  async function generar() {
    setError('');
    setResultado(null);

    if (!seleccion.local) return setError('Seleccioná un local o departamento del plano antes de continuar.');
    const faltante = validarPersona(persona);
    if (faltante) return setError(faltante);
    if (!inicio || !fin) return setError('Elegí la fecha de inicio y la de finalización.');
    if (plazo.error) return setError('La fecha de finalización debe ser posterior a la fecha de inicio.');

    setCargando(true);
    try {
      const datos = {
        local: seleccion.local,
        tipo: seleccion.tipo,
        piso: String(seleccion.piso),
        ...datosPersona(persona),
        fecha_inicio: inicio,
        fecha_fin: fin,
        plazo_meses: plazo.texto,
        plazo_meses_numero: plazo.numero
      };
      const { bytes, nombreArchivo, guardado } = await generarPdf('/api/comodato/generar', datos, clave);
      const archivo = await guardarPdf(bytes, nombreArchivo);
      setResultado({ archivo, nombreArchivo, guardado });
    } catch (e) {
      if (e.message === 'Clave incorrecta.') salir();
      setError(e.message);
    } finally {
      setCargando(false);
    }
  }

  return (
    <Pantalla titulo="Crear Un Nuevo Contrato de Comodato">
      
      <Tarjeta>
        <Seccion>Elegir Local o Departamento</Seccion>
        <Text style={{ fontFamily: fuentes.cuerpo, color: colores.marron, marginBottom: 12 }}>
          Elegí la planta y tocá una unidad del plano para seleccionarla:
        </Text>
        <Plano
          valor={seleccion.local}
          onChange={(local, planta) => setSeleccion({ local, tipo: planta.tipo, piso: planta.piso })}
        />
        <Text style={{ fontFamily: fuentes.cuerpo, color: colores.negro, marginTop: 12, marginBottom: 8 }}>
          Seleccionado: <Text style={{ fontFamily: fuentes.ui }}>{seleccion.local || 'Ninguno'}</Text>
        </Text>

        <CamposPersona datos={persona} setDatos={setPersona} />

        <Seccion>Plazo del Comodato</Seccion>
        <CampoFecha label="Fecha de inicio:" valor={inicio} onChange={setInicio} />
        <CampoFecha label="Fecha de finalización:" valor={fin} onChange={setFin} />
        <Campo
          label="Duración calculada en meses:"
          value={plazo.texto}
          editable={false}
          placeholder="Se calcula al elegir las fechas"
        />
        {plazo.error && <Mensaje>La fecha de finalización debe ser posterior a la fecha de inicio.</Mensaje>}

        <Boton texto="Generar Comodato" onPress={generar} cargando={cargando} />
        <Mensaje>{error}</Mensaje>
        <ResultadoPdf resultado={resultado} />
      </Tarjeta>
    </Pantalla>
  );
}
