import React, { useState, useEffect } from 'react';
import EditarPerfil from './EditarPerfil';
import BuscarViaje from './BuscarViaje';
import PublicarViaje from './PublicarViaje';
import MisSolicitudesPasajero from './MisSolicitudesPasajero';
import GestionSolicitudesConductor from './GestionSolicitudesConductor';

export default function Home({ usuarioDatos, alActualizarUsuario, cerrarSesion }) {
  const [pestana, setPestana] = useState('inicio');
  const [viajes, setViajes] = useState([]);
  const [solicitudes, setSolicitudes] = useState([]);
  const [errorCritico, setErrorCritico] = useState(null);

  const idTipoNum = Number(usuarioDatos?.idTipo || 1);
  const tipoStr = String(usuarioDatos?.idTipo || '').toLowerCase();

  const esPasajeroPuro = idTipoNum === 1 || tipoStr === 'pasajero';
  const esConductorPuro = idTipoNum === 2 || tipoStr === 'conductor';
  const esAmbos = idTipoNum === 3 || tipoStr === 'ambos';

  const [modoViaje, setModoViaje] = useState(esConductorPuro ? 'publicar' : 'buscar');

  useEffect(() => {
    try {
      const viajesGuardados = localStorage.getItem('listaViajes');
      const solicitudesGuardadas = localStorage.getItem('listaSolicitudes');

      if (viajesGuardados) setViajes(JSON.parse(viajesGuardados));
      if (solicitudesGuardadas) setSolicitudes(JSON.parse(solicitudesGuardadas));
    } catch (e) {
      console.error("Error al leer localStorage:", e);
    }
  }, []);

  const publicarNuevoViaje = (nuevoViaje) => {
    try {
      const viajeConId = {
        ...nuevoViaje,
        idViaje: nuevoViaje?.idViaje || Date.now().toString(),
        conductor: nuevoViaje?.conductor || usuarioDatos?.nombre || 'Conductor',
        estado: 'activo' // Estado inicial del viaje
      };
      const listaActualizada = [viajeConId, ...viajes];
      setViajes(listaActualizada);
      localStorage.setItem('listaViajes', JSON.stringify(listaActualizada));
    } catch (e) {
      console.error("Error al publicar:", e);
    }
  };

  const actualizarViaje = (idViaje, nuevosDatos) => {
    try {
      const listaActualizada = viajes.map((v) => {
        const idUnico = v.idViaje || v.id;
        if (String(idUnico) === String(idViaje)) {
          return { ...v, ...nuevosDatos };
        }
        return v;
      });
      setViajes(listaActualizada);
      localStorage.setItem('listaViajes', JSON.stringify(listaActualizada));
    } catch (e) {
      console.error("Error al actualizar el viaje:", e);
    }
  };

  // NUEVA FUNCIÓN: Finalizar viaje localmente para la interfaz
  const finalizarViaje = (idViaje) => {
    try {
      const listaActualizada = viajes.map((v) => {
        const idUnico = v.idViaje || v.id;
        if (String(idUnico) === String(idViaje)) {
          return { ...v, estado: 'finalizado' };
        }
        return v;
      });
      setViajes(listaActualizada);
      localStorage.setItem('listaViajes', JSON.stringify(listaActualizada));
    } catch (e) {
      console.error("Error al finalizar el viaje:", e);
    }
  };

  const eliminarViaje = (idViaje) => {
    try {
      const listaViajesActualizados = viajes.filter((v) => {
        const idUnico = v.idViaje || v.id;
        return String(idUnico) !== String(idViaje);
      });
      setViajes(listaViajesActualizados);
      localStorage.setItem('listaViajes', JSON.stringify(listaViajesActualizados));

      const listaSolicitudesActualizadas = solicitudes.filter((s) => String(s.idViaje) !== String(idViaje));
      setSolicitudes(listaSolicitudesActualizadas);
      localStorage.setItem('listaSolicitudes', JSON.stringify(listaSolicitudesActualizadas));
    } catch (e) {
      console.error("Error al eliminar el viaje:", e);
    }
  };

  const enviarSolicitudViaje = (solicitudObjeto) => {
    try {
      const listaActualizada = [...solicitudes, solicitudObjeto];
      setSolicitudes(listaActualizada);
      localStorage.setItem('listaSolicitudes', JSON.stringify(listaActualizada));
    } catch (e) {
      console.error("Error al solicitar:", e);
    }
  };

  const cambiarEstadoSolicitud = (idSolicitud, nuevoEstado) => {
    try {
      const listaActualizada = solicitudes.map((s) =>
        String(s?.idSolicitud) === String(idSolicitud) ? { ...s, estado: nuevoEstado } : s
      );
      setSolicitudes(listaActualizada);
      localStorage.setItem('listaSolicitudes', JSON.stringify(listaActualizada));
    } catch (e) {
      console.error("Error al cambiar estado:", e);
    }
  };

  if (errorCritico) {
    return (
      <div style={{ padding: '20px', background: '#ffebee', color: '#c62828', margin: '20px', borderRadius: '8px' }}>
        <h3>⚠️ Ocurrió un detalle al cargar esta sección</h3>
        <p>{errorCritico.toString()}</p>
        <button onClick={() => { setErrorCritico(null); setPestana('inicio'); }} style={{ padding: '8px 15px', background: '#333', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', marginTop: '10px' }}>
          Regresar al Inicio
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="barra-navegacion">
        <button 
          type="button"
          className={`btn-tab ${pestana === 'inicio' ? 'activo' : ''}`}
          onClick={() => setPestana('inicio')}
        >
          🏠 Inicio
        </button>

        <button 
          type="button"
          className={`btn-tab ${pestana === 'viajes' ? 'activo' : ''}`}
          onClick={() => setPestana('viajes')}
        >
          🚗 Viajes
        </button>

        <button 
          type="button"
          className={`btn-tab ${pestana === 'editar' ? 'activo' : ''}`}
          onClick={() => setPestana('editar')}
        >
          ✏️ Perfil
        </button>
      </div>

      {pestana === 'inicio' && (
        <div className="formulario-flex">
          <div className="encabezado-seccion">
            <h2 className="titulo-seccion">🚗 ¡Bienvenida a Help-móvil!</h2>
            
            <div className="contenedor-perfil-inicio">
              {usuarioDatos?.fotoPerfil && (
                <img 
                  src={usuarioDatos.fotoPerfil} 
                  alt="Foto de perfil" 
                  className="foto-perfil-inicio" 
                />
              )}
              
              <p className="subtitulo-seccion" style={{ marginTop: '5px' }}>
                Hola, <strong>{usuarioDatos?.nombre || 'Usuario'}</strong>
              </p>
              
              <p className="correo-inicio">
                {usuarioDatos?.correo || 'Sin correo registrado'}
              </p>
            </div>
          </div>

          <div className="texto-bienvenida">
            <p>
              ¡Sesión iniciada con éxito! Utiliza el menú de arriba para navegar a la sección de <strong>Viajes</strong> o editar tu <strong>Perfil</strong>.
            </p>
          </div>

          <button 
            type="button" 
            onClick={cerrarSesion} 
            className="btn-cerrar-sesion"
          >
            Cerrar Sesión
          </button>
        </div>
      )}

      {pestana === 'viajes' && (
        <div className="formulario-flex">
          <div className="barra-navegacion" style={{ marginBottom: '15px' }}>
            {(esPasajeroPuro || esAmbos) && (
              <button 
                type="button"
                className={`btn-tab ${modoViaje === 'buscar' ? 'activo' : ''}`}
                onClick={() => setModoViaje('buscar')}
              >
                🔍 Buscar
              </button>
            )}

            {(esPasajeroPuro || esAmbos) && (
              <button 
                type="button"
                className={`btn-tab ${modoViaje === 'misSolicitudes' ? 'activo' : ''}`}
                onClick={() => setModoViaje('misSolicitudes')}
              >
                📩 Mis Viajes
              </button>
            )}

            {(esConductorPuro || esAmbos) && (
              <button 
                type="button"
                className={`btn-tab ${modoViaje === 'publicar' ? 'activo' : ''}`}
                onClick={() => setModoViaje('publicar')}
              >
                ➕ Publicar
              </button>
            )}

            {(esConductorPuro || esAmbos) && (
              <button 
                type="button"
                className={`btn-tab ${modoViaje === 'gestionConductor' ? 'activo' : ''}`}
                onClick={() => setModoViaje('gestionConductor')}
              >
                🙋‍♂️ Pasajeros
              </button>
            )}
          </div>

          {(() => {
            try {
              if (modoViaje === 'buscar') {
                return (
                  <BuscarViaje
                    viajes={viajes}
                    solicitudes={solicitudes}
                    alEnviarSolicitud={enviarSolicitudViaje}
                    usuarioActual={usuarioDatos}
                  />
                );
              }
              if (modoViaje === 'misSolicitudes') {
                return (
                  <MisSolicitudesPasajero
                    solicitudes={solicitudes}
                    viajes={viajes}
                    usuarioActual={usuarioDatos}
                  />
                );
              }
              if (modoViaje === 'publicar') {
                return (
                  <PublicarViaje
                    alPublicar={publicarNuevoViaje}
                    usuarioActual={usuarioDatos}
                  />
                );
              }
              if (modoViaje === 'gestionConductor') {
                return (
                  <GestionSolicitudesConductor
                    solicitudes={solicitudes}
                    viajes={viajes}
                    usuarioActual={usuarioDatos}
                    alCambiarEstadoSolicitud={cambiarEstadoSolicitud}
                    onActualizarViaje={actualizarViaje}
                    onEliminarViaje={eliminarViaje}
                    onFinalizarViaje={finalizarViaje} 
                  />
                );
              }
            } catch (err) {
              console.error("Error renderizando subcomponente:", err);
              return <p style={{ color: 'red' }}>Error al cargar esta vista: {err.message}</p>;
            }
          })()}
        </div>
      )}

      {pestana === 'editar' && (
        <EditarPerfil 
          usuarioActual={usuarioDatos} 
          alGuardarCambios={alActualizarUsuario} 
        />
      )}
    </div>
  );
}