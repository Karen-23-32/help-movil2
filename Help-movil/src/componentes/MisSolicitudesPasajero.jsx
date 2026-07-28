import React from 'react';

export default function MisSolicitudesPasajero({ solicitudes = [], viajes = [], usuarioActual }) {
  const nombrePasajero = (usuarioActual?.nombre || '').trim().toLowerCase();

  // Filtramos solo las solicitudes hechas por este pasajero
  const misPeticiones = solicitudes.filter(
    (s) => (s.idPasajero || '').trim().toLowerCase() === nombrePasajero
  );

  return (
    <div className="formulario-flex">
      <div className="encabezado-seccion">
        <h3 className="titulo-seccion">📩 Mis Solicitudes de Viaje</h3>
        <p className="subtitulo-seccion">Aquí puedes ver el estatus y costo de tus viajes</p>
      </div>

      {misPeticiones.length === 0 ? (
        <p className="texto-vacio-aislado">
          No has solicitado unirte a ningún viaje todavía. Ve a la pestaña "Buscar" para unirte a uno.
        </p>
      ) : (
        misPeticiones.map((sol) => {
          const datosViaje = viajes.find((v) => String(v.idViaje || v.id) === String(sol.idViaje));
          
          // Verificamos si el viaje ya está finalizado globalmente o en la solicitud
          const esFinalizado = sol.estado === 'Finalizado' || datosViaje?.estado === 'Finalizado';
          const estadoActual = esFinalizado ? 'Finalizado' : sol.estado;

          const origen = sol.origen || datosViaje?.origen || 'Origen';
          const destino = sol.destino || datosViaje?.destino || 'Destino';
          const hora = sol.hora || datosViaje?.hora || datosViaje?.fechaHora || 'N/A';
          const conductor = sol.conductor || datosViaje?.conductor || datosViaje?.idConductor || 'Conductor';
          const precio = sol.precio || datosViaje?.precio || '0';

          return (
            <div key={sol.idSolicitud || sol.id} className="tarjeta-viaje-aislada" style={{ background: '#fff', padding: '15px', borderRadius: '8px', marginBottom: '15px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
              <div className="encabezado-tarjeta-aislada" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <span className="texto-ruta-titulo">🚗 <strong>{origen} ➔ {destino}</strong></span>
                <span className={`badge-estado-aislado`} style={{
                  padding: '5px 10px',
                  borderRadius: '5px',
                  color: '#fff',
                  fontWeight: 'bold',
                  background: estadoActual === 'Aceptada' ? '#28a745' : 
                              estadoActual === 'Finalizado' ? '#17a2b8' : 
                              (estadoActual === 'Cancelada' || estadoActual === 'Rechazada' ? '#dc3545' : '#ffc107')
                }}>
                  {estadoActual === 'Cancelada' ? 'Rechazada' : estadoActual}
                </span>
              </div>

              <div className="grid-detalles-aislados" style={{ fontSize: '14px', color: '#555', display: 'flex', flexDirection: 'column', gap: '5px' }}>
                <p>👤 <strong>Conductor:</strong> {conductor}</p>
                <p>📅 <strong>Hora:</strong> {hora}</p>
                
                {/* Ocultamos el precio si ya finalizó, o lo mostramos si prefieres */}
                {!esFinalizado && <p>💲 <strong>Precio:</strong> ${precio} MXN</p>}
              </div>

              {esFinalizado && (
                <div style={{ marginTop: '10px', padding: '8px', background: '#e0f7fa', color: '#006064', borderRadius: '5px', fontSize: '13px' }}>
                  🏁 Este viaje ha finalizado con éxito. ¡Gracias por viajar con Help-móvil!
                </div>
              )}

              {estadoActual === 'Aceptada' && (
                <div style={{ marginTop: '10px', padding: '8px', background: '#e8f5e9', color: '#2e7d32', borderRadius: '5px', fontSize: '13px' }}>
                  🎉 ¡Felicidades! El conductor ha aceptado tu solicitud. ¡Prepárate para el viaje!
                </div>
              )}

              {(estadoActual === 'Cancelada' || estadoActual === 'Rechazada') && (
                <div style={{ marginTop: '10px', padding: '8px', background: '#ffebee', color: '#c62828', borderRadius: '5px', fontSize: '13px' }}>
                  ❌ Lo sentimos, el conductor ha rechazado o cancelado tu solicitud para este viaje.
                </div>
              )}

              {estadoActual === 'Pendiente' && (
                <div style={{ marginTop: '10px', padding: '8px', background: '#fffde7', color: '#f57f17', borderRadius: '5px', fontSize: '13px' }}>
                  ⏳ Tu solicitud está pendiente de revisión por el conductor.
                </div>
              )}
            </div>
          );
        })
      )}
    </div>
  );
}