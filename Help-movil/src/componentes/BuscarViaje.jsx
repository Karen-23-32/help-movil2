import React, { useState } from 'react';
import Mapa from './Mapa';

export default function BuscarViaje({ viajes = [], solicitudes = [], alEnviarSolicitud, usuarioActual }) {
  const [terminoBusqueda, setTerminoBusqueda] = useState('');

  // Filtrar viajes ocultando los que ya fueron aceptados
  const viajesDisponibles = (viajes || []).filter(viaje => {
    const idUnicoViaje = viaje?.idViaje || viaje?.id;
    
    const yaFueAceptado = (solicitudes || []).some(
      (s) => String(s?.idViaje) === String(idUnicoViaje) && s?.estado === 'Aceptada'
    );

    if (yaFueAceptado) return false;

    const coincideBusqueda = 
      viaje?.destino?.toLowerCase().includes(terminoBusqueda.toLowerCase()) ||
      viaje?.origen?.toLowerCase().includes(terminoBusqueda.toLowerCase());

    return coincideBusqueda;
  });

  return (
    <div className="contenedor-seccion">
      <h2>Buscar Viaje Disponible</h2>
      <p>Consulta la ruta oficial y encuentra un trayecto disponible para llegar a tu destino.</p>

      <div className="grupo-input" style={{ margin: '20px 0' }}>
        <input 
          type="text" 
          placeholder="Buscar por origen o destino (ej. UTP)..." 
          value={terminoBusqueda}
          onChange={(e) => setTerminoBusqueda(e.target.value)}
          style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }}
        />
      </div>

      <div className="lista-viajes">
        {viajesDisponibles.length === 0 ? (
          <p>No hay viajes disponibles en este momento.</p>
        ) : (
          viajesDisponibles.map((viaje, index) => {
            const idUnicoViaje = viaje?.idViaje || viaje?.id || `viaje-${index}`;
            const idMapaUnico = `mapa-tarjeta-${idUnicoViaje}`;
            
            const yaSolicitado = (solicitudes || []).some(
              (s) => String(s?.idViaje) === String(idUnicoViaje) && s?.idPasajero === (usuarioActual?.nombre || 'Pasajero')
            );

            return (
              <div key={idUnicoViaje} className="tarjeta-viaje" style={{ background: '#fff', padding: '15px', borderRadius: '8px', marginBottom: '15px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)' }}>
                
                {/* Mapa interactivo original de Leaflet adaptado por tarjeta */}
                <Mapa id={idMapaUnico} />

                <h4>{viaje?.origen || 'Origen'} ➔ {viaje?.destino || 'Destino'}</h4>
                <p><strong>Conductor:</strong> {viaje?.conductor || viaje?.idConductor || 'No especificado'}</p>
                <p><strong>Hora:</strong> {viaje?.hora || viaje?.fechaHora || 'N/A'}</p>
                <p><strong>Lugares disponibles:</strong> {viaje?.lugares || '1'}</p>
                <p><strong>Distancia estimada:</strong> ~4.5 km (10 min)</p>
                <p><strong>Precio:</strong> ${viaje?.precio || '30'} MXN</p>

                <button 
                  disabled={yaSolicitado}
                  onClick={() => {
                    const nuevaSolicitud = {
                      idSolicitud: Date.now().toString() + Math.random().toString(36).substring(2, 5),
                      idViaje: idUnicoViaje,
                      idPasajero: usuarioActual?.nombre || 'Pasajero',
                      conductor: viaje?.conductor || viaje?.idConductor || '',
                      origen: viaje?.origen,
                      destino: viaje?.destino,
                      hora: viaje?.hora || viaje?.fechaHora,
                      estado: 'Pendiente'
                    };

                    if (alEnviarSolicitud) {
                      alEnviarSolicitud(nuevaSolicitud);
                    }
                    alert('¡Solicitud enviada al conductor con éxito!');
                  }}
                  style={{ 
                    background: yaSolicitado ? '#ccc' : '#8A2BE2', 
                    color: '#fff', 
                    border: 'none', 
                    padding: '8px 15px', 
                    borderRadius: '5px', 
                    cursor: yaSolicitado ? 'not-allowed' : 'pointer', 
                    marginTop: '8px' 
                  }}
                >
                  {yaSolicitado ? 'Solicitud Enviada' : 'Solicitar Unirse'}
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}