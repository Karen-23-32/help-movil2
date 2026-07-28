import React, { useState } from 'react';
import Mapa from './Mapa';

export default function PublicarViaje({ alPublicar, usuarioActual }) {
  const [origen] = useState('PEPSI');
  const [destino] = useState('UTP');
  const [hora, setHora] = useState('');
  const [lugares, setLugares] = useState('');
  const [precio, setPrecio] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!hora || !lugares || !precio) {
      alert('Por favor completa todos los campos, incluyendo el precio.');
      return;
    }

    const nuevoViaje = {
      origen,
      destino,
      hora,
      lugares,
      precio,
      conductor: usuarioActual?.nombre || 'Karen'
    };

    if (alPublicar) {
      alPublicar(nuevoViaje);
    }

    alert('¡Viaje publicado con éxito!');
    setHora('');
    setLugares('');
    setPrecio('');
  };

  return (
    <div className="contenedor-seccion">
      <h2>Publicar Nuevo Trayecto</h2>
      <p>Comparte tu ruta oficial para que los pasajeros puedan unirse.</p>

      <Mapa />

      <form onSubmit={handleSubmit} style={{ background: '#fff', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', marginTop: '20px' }}>
        <div style={{ marginBottom: '15px' }}>
          <label>Origen:</label>
          <input type="text" value={origen} disabled style={{ width: '100%', padding: '8px', background: '#f0f0f0', border: '1px solid #ccc', borderRadius: '5px' }} />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Destino:</label>
          <input type="text" value={destino} disabled style={{ width: '100%', padding: '8px', background: '#f0f0f0', border: '1px solid #ccc', borderRadius: '5px' }} />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Hora de Salida:</label>
          <input 
            type="time" 
            value={hora} 
            onChange={(e) => setHora(e.target.value)} 
            required
            style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '5px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Lugares Disponibles:</label>
          <input 
            type="number" 
            min="1" 
            max="6" 
            value={lugares} 
            onChange={(e) => setLugares(e.target.value)} 
            required
            style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '5px' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Precio por Pasajero ($ MXN):</label>
          <input 
            type="number" 
            min="0" 
            value={precio} 
            onChange={(e) => setPrecio(e.target.value)} 
            placeholder="Ej. 30"
            required
            style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '5px' }}
          />
        </div>

        <button 
          type="submit"
          style={{ background: '#28a745', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer', width: '100%', fontWeight: 'bold' }}
        >
          Publicar Viaje
        </button>
      </form>
    </div>
  );
}