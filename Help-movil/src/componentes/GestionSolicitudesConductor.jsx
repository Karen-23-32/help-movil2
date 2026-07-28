import React, { useState } from 'react';
import Mapa from './Mapa';

export default function GestionSolicitudesConductor({ 
  viajes = [], 
  solicitudes = [], 
  onActualizarViaje, 
  onEliminarViaje, 
  onActualizarSolicitud, 
  alCambiarEstadoSolicitud, // <--- Aceptamos ambos nombres por compatibilidad
  onFinalizarViaje,         // <--- Prop para finalizar el viaje
  usuarioActual 
}) {
  const [viajeEditando, setViajeEditando] = useState(null);
  const [precioNuevo, setPrecioNuevo] = useState('');
  const [lugaresNuevo, setLugaresNuevo] = useState('');

  // Unificamos la función de actualización de solicitudes por si acaso
  const manejarActualizacionSolicitud = alCambiarEstadoSolicitud || onActualizarSolicitud;

  // Filtramos los viajes publicados por este conductor
  const misViajes = (viajes || []).filter(v => {
    const conductorViaje = (v?.conductor || v?.idConductor || '').trim().toLowerCase();
    const nombreUsuario = (usuarioActual?.nombre || usuarioActual?.id || 'karen').trim().toLowerCase();
    return conductorViaje === nombreUsuario || conductorViaje === 'karen';
  });

  return (
    <div className="formulario-flex">
      <div className="encabezado-seccion">
        <h3 className="titulo-seccion">🚗 Mis Viajes Publicados (Conductor)</h3>
        <p className="subtitulo-seccion">Administra, edita el costo, acepta pasajeros, finaliza o elimina las publicaciones.</p>
      </div>

      <div className="lista-viajes" style={{ marginTop: '15px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {misViajes.length === 0 ? (
          <p className="texto-vacio-aislado">No tienes viajes publicados actualmente.</p>
        ) : (
          misViajes.map((viaje, index) => {
            const idUnicoViaje = viaje?.idViaje || viaje?.id || `viaje-${index}`;
            const idMapaUnico = `mapa-conductor-${idUnicoViaje}`;
            const estadoViaje = viaje?.estado || 'activo';
            
            // Buscamos las solicitudes vinculadas a este viaje específico
            const solicitudesDeEsteViaje = (solicitudes || []).filter(
              s => String(s?.idViaje) === String(idUnicoViaje)
            );

            const esEsteElQueSeEdita = viajeEditando === idUnicoViaje;

            return (
              <div 
                key={idUnicoViaje} 
                style={{ 
                  background: estadoViaje === 'finalizado' ? '#f0f0f0' : '#fff', 
                  padding: '15px', 
                  borderRadius: '8px', 
                  border: '1px solid #ddd',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                  opacity: estadoViaje === 'finalizado' ? 0.8 : 1
                }}
              >
                <Mapa id={idMapaUnico} />

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
                  <h4 style={{ margin: 0 }}>{viaje?.origen || 'Origen'} ➔ {viaje?.destino || 'Destino'}</h4>
                  <span style={{ 
                    padding: '4px 8px', 
                    borderRadius: '4px', 
                    fontSize: '0.8rem', 
                    fontWeight: 'bold',
                    background: estadoViaje === 'finalizado' ? '#9e9e9e' : '#4caf50',
                    color: '#fff'
                  }}>
                    {estadoViaje === 'finalizado' ? '🏁 Finalizado' : '🟢 Activo'}
                  </span>
                </div>
                
                {esEsteElQueSeEdita ? (
                  <div style={{ background: '#f9f9f9', padding: '10px', borderRadius: '5px', margin: '10px 0', border: '1px solid #ccc' }}>
                    <label style={{ display: 'block', marginBottom: '5px' }}><strong>Nuevo Precio ($):</strong></label>
                    <input 
                      type="number" 
                      value={precioNuevo} 
                      onChange={(e) => setPrecioNuevo(e.target.value)} 
                      style={{ width: '100%', padding: '6px', marginBottom: '8px', boxSizing: 'border-box' }}
                    />
                    <label style={{ display: 'block', marginBottom: '5px' }}><strong>Lugares disponibles:</strong></label>
                    <input 
                      type="number" 
                      value={lugaresNuevo} 
                      onChange={(e) => setLugaresNuevo(e.target.value)} 
                      style={{ width: '100%', padding: '6px', marginBottom: '8px', boxSizing: 'border-box' }}
                    />
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <button 
                        type="button"
                        onClick={() => {
                          if (onActualizarViaje) {
                            onActualizarViaje(idUnicoViaje, {
                              ...viaje,
                              precio: precioNuevo !== '' ? precioNuevo : viaje.precio,
                              lugares: lugaresNuevo !== '' ? lugaresNuevo : viaje.lugares
                            });
                          }
                          setViajeEditando(null);
                          alert('¡Viaje actualizado con éxito!');
                        }}
                        style={{ background: '#4CAF50', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
                      >
                        Guardar Cambios
                      </button>
                      <button 
                        type="button"
                        onClick={() => setViajeEditando(null)}
                        style={{ background: '#9e9e9e', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer' }}
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <p style={{ margin: '4px 0' }}><strong>Hora:</strong> {viaje?.hora || viaje?.fechaHora || 'N/A'}</p>
                    <p style={{ margin: '4px 0' }}><strong>Lugares disponibles:</strong> {viaje?.lugares || '1'}</p>
                    <p style={{ margin: '4px 0' }}><strong>Precio:</strong> ${viaje?.precio || '30'} MXN</p>
                  </>
                )}

                <div style={{ marginTop: '12px', borderTop: '1px dashed #ccc', paddingTop: '10px' }}>
                  <h5 style={{ margin: '0 0 8px 0' }}>Solicitudes de pasajeros:</h5>
                  {solicitudesDeEsteViaje.length === 0 ? (
                    <p style={{ fontSize: '0.9rem', color: '#666', margin: 0 }}>No hay solicitudes pendientes.</p>
                  ) : (
                    solicitudesDeEsteViaje.map(solicitud => {
                      const idSolicitudReal = solicitud.idSolicitud || solicitud.id;
                      const estadoActual = solicitud.estado || 'Pendiente';
                      
                      return (
                        <div 
                          key={idSolicitudReal} 
                          style={{ 
                            display: 'flex', 
                            justifyContent: 'space-between', 
                            alignItems: 'center', 
                            background: '#f1f1f1', 
                            padding: '8px 10px', 
                            borderRadius: '4px', 
                            marginTop: '6px' 
                          }}
                        >
                          <span style={{ fontSize: '0.9rem' }}>
                            <strong>{solicitud.idPasajero || solicitud.pasajero || 'Pasajero'}</strong> ({estadoActual})
                          </span>
                          
                          {estadoViaje !== 'finalizado' && (
                            <div style={{ display: 'flex', gap: '5px' }}>
                              <button 
                                type="button"
                                onClick={() => {
                                  if (manejarActualizacionSolicitud) {
                                    manejarActualizacionSolicitud(idSolicitudReal, 'Aceptada');
                                  }
                                }}
                                style={{ background: '#2e7d32', color: '#fff', border: 'none', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 'bold' }}
                              >
                                Aceptar
                              </button>
                              <button 
                                type="button"
                                onClick={() => {
                                  if (manejarActualizacionSolicitud) {
                                    manejarActualizacionSolicitud(idSolicitudReal, 'Rechazada');
                                  }
                                }}
                                style={{ background: '#c62828', color: '#fff', border: 'none', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 'bold' }}
                              >
                                Rechazar
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>

                {!esEsteElQueSeEdita && (
                  <div style={{ display: 'flex', gap: '10px', marginTop: '12px', flexWrap: 'wrap' }}>
                    {estadoViaje !== 'finalizado' ? (
                      <>
                        <button 
                          type="button"
                          onClick={() => {
                            if (onFinalizarViaje) {
                              onFinalizarViaje(idUnicoViaje);
                            }
                          }}
                          style={{ background: '#22c55e', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
                        >
                          🏁 Finalizar Viaje
                        </button>

                        <button 
                          type="button"
                          onClick={() => {
                            setViajeEditando(idUnicoViaje);
                            setPrecioNuevo(viaje.precio || '');
                            setLugaresNuevo(viaje.lugares || '');
                          }}
                          style={{ background: '#ff9800', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}
                        >
                          ✏️ Editar Viaje
                        </button>
                      </>
                    ) : (
                      <span style={{ color: '#666', fontStyle: 'italic', fontSize: '0.9rem', alignSelf: 'center' }}>
                        Este viaje ya ha concluido.
                      </span>
                    )}

                    <button 
                      type="button"
                      onClick={() => {
                        if (window.confirm('¿Estás seguro de cancelar y eliminar por completo esta publicación?')) {
                          if (onEliminarViaje) {
                            onEliminarViaje(idUnicoViaje);
                          }
                        }
                      }}
                      style={{ background: '#d32f2f', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', marginLeft: 'auto' }}
                    >
                      🗑️ Eliminar
                    </button>
                  </div>
                )}

              </div>
            );
          })
        )}
      </div>
    </div>
  );
}