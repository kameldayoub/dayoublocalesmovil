import React, { useEffect, useRef, useState } from 'react';
import { Text, View } from 'react-native';
import Pantalla from '../components/Pantalla';
import { PLANTAS } from '../data/locales';
import Plano from '../components/Plano';
import { Boton, Mensaje, Seccion, Tarjeta } from '../components/ui';
import { useAuth } from '../auth';
import { contratosPorLocal } from '../api';
import { abrirPdf, descargarPdf } from '../pdf';
import { formatearFecha } from '../utils/plazo';
import { colores, fuentes, radio } from '../theme';

function Fila({ nombre, valor }) {
  return (
    <View style={{ flexDirection: 'row', marginBottom: 6 }}>
      <Text style={{ fontFamily: fuentes.ui, fontSize: 11, color: colores.marron, textTransform: 'uppercase', width: 110 }}>
        {nombre}
      </Text>
      <Text style={{ fontFamily: fuentes.cuerpo, color: colores.negro, flex: 1 }}>{valor || '-'}</Text>
    </View>
  );
}

function ContratoCard({ titulo, filas, contrato }) {
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');

  async function ver() {
    if (!contrato.pdf_url) return setError('No se pudo generar el link del PDF.');
    setError('');
    setCargando(true);
    try {
      const archivo = await descargarPdf(contrato.pdf_url, contrato.nombre_archivo || 'Contrato.pdf');
      await abrirPdf(archivo);
    } catch (e) {
      setError('No se pudo abrir el PDF.');
    } finally {
      setCargando(false);
    }
  }

  return (
    <View
      style={{
        backgroundColor: colores.campo,
        borderWidth: 1.5,
        borderColor: colores.beige,
        borderRadius: radio,
        padding: 16,
        marginTop: 14
      }}
    >
      <Text
        style={{
          fontFamily: fuentes.titulo,
          fontSize: 15,
          color: colores.marron,
          textTransform: 'uppercase',
          letterSpacing: 0.6,
          marginBottom: 12
        }}
      >
        {titulo}
      </Text>
      {filas.map(([nombre, valor]) => (
        <Fila key={nombre} nombre={nombre} valor={valor} />
      ))}
      <Boton texto="Ver PDF" onPress={ver} cargando={cargando} style={{ marginTop: 10, color: colores.negro }} />
      <Mensaje>{error}</Mensaje>
    </View>
  );
}

function Insignia({ ocupado }) {
  return (
    <View
      style={{
        alignSelf: 'flex-start',
        backgroundColor: ocupado ? colores.bordo : colores.libre,
        borderRadius: 999,
        paddingVertical: 7,
        paddingHorizontal: 18
      }}
    >
      <Text style={{ fontFamily: fuentes.ui, fontSize: 12, letterSpacing: 1.6, color: '#fff', textTransform: 'uppercase' }}>
        {ocupado ? 'Ocupado' : 'Libre'}
      </Text>
    </View>
  );
}

const nombreCompleto = (c) => `${c.apellido} ${c.nombre}`.toUpperCase();

function Resultado({ estado }) {
  const nota = { fontFamily: fuentes.cuerpoCursiva, color: colores.marron, marginTop: 12 };

  if (!estado) return <Text style={nota}>Tocá un local o departamento del plano para ver sus contratos.</Text>;
  if (estado.cargando) return <Text style={nota}>Consultando...</Text>;
  if (estado.error) return <Mensaje>{estado.error}</Mensaje>;

  const datos = estado.datos;
  if (datos.estado === 'libre') {
    return (
      <View>
        <Insignia ocupado={false} />
        <Text style={nota}>{datos.local} no tiene un comodato vigente.</Text>
      </View>
    );
  }

  const c = datos.comodato;
  const d = datos.desalojo;
  return (
    <View>
      <Insignia ocupado />
      <ContratoCard
        titulo="Comodato"
        contrato={c}
        filas={[
          ['Comodatario', nombreCompleto(c)],
          ['CUIT', c.cuit],
          ['Inicio', formatearFecha(c.fecha_inicio)],
          ['Vencimiento', formatearFecha(c.fecha_fin)],
          ['Plazo', c.plazo_meses],
          ['Generado el', formatearFecha(c.created_at)]
        ]}
      />
      {d ? (
        <ContratoCard
          titulo="Comodato de desocupación"
          contrato={d}
          filas={[
            ['Comodatario', nombreCompleto(d)],
            ['CUIT', d.cuit],
            ['Generado el', formatearFecha(d.created_at)]
          ]}
        />
      ) : (
        <Text style={nota}>Todavía no hay un comodato de desocupación cargado para esta unidad.</Text>
      )}
    </View>
  );
}

export default function LocalesScreen() {
  const { clave, salir } = useAuth();
  const [local, setLocal] = useState('');
  const [estado, setEstado] = useState(null);
  const ultimaConsulta = useRef(0);

  // En esta pantalla libre/ocupado sale de la base de datos
  const [estados, setEstados] = useState({ 'Local 9': 'mantenimiento' });
  const anotar = (id, datos) =>
    id !== 'Local 9' && setEstados((previos) => ({ ...previos, [id]: datos.estado === 'ocupado' ? 'ocupado' : 'disponible' }));

  useEffect(() => {
    if (!clave) return;
    PLANTAS.flatMap((p) => p.locales)
      .filter((l) => !l.clausurado)
      .forEach((l) => contratosPorLocal(l.id, clave).then((datos) => anotar(l.id, datos)).catch(() => {}));
  }, [clave]);

  async function elegir(id) {
    setLocal(id);
    const numero = ++ultimaConsulta.current;
    setEstado({ cargando: true });
    try {
      const datos = await contratosPorLocal(id, clave);
      anotar(id, datos);
      if (numero === ultimaConsulta.current) setEstado({ datos });
    } catch (e) {
      if (e.sinAcceso) return salir();
      if (numero === ultimaConsulta.current) setEstado({ error: e.message });
    }
  }

  return (
    <Pantalla titulo="Locales Actuales">
      <Tarjeta>
        <Seccion>Elegir Local o Departamento</Seccion>
        <Plano estados={estados} valor={local} onChange={(id) => elegir(id)} />
        <Text style={{ fontFamily: fuentes.cuerpo, color: colores.negro, marginTop: 12 }}>
          Seleccionado: <Text style={{ fontFamily: fuentes.ui }}>{local || 'Ninguno'}</Text>
        </Text>

        <Seccion>Contratos</Seccion>
        <Resultado estado={estado} />
      </Tarjeta>
      <Boton texto="Cerrar sesión" onPress={salir} secundario style={{ marginTop: 18 }} />
    </Pantalla>
  );
}
