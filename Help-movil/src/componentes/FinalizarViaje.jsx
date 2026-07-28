import React, { useState } from 'react';

export default function FinalizarViaje({ onFinalizar, regresarHome }) {
  const [pago, setPago] = useState('');
  const [idViaje, setIdViaje] = useState('');
  const [estado, setEstado] = useState('Finalizado'); // Conectado a la tabla estado

  const manejarSubmit = (e) => {
    e.preventDefault();
    if (onFinalizar) {
      onFinalizar({ idViaje, pago, estado });
    }
  };

  return (
    <form onSubmit={manejarSubmit} className="formulario-flex">
      <div className="encabezado-seccion">
        <h2 className="titulo-seccion">🏁 Gestionar Estado y Pago</h2>
        <p className="subtitulo-seccion">Help-móvil</p>
      </div>

      <div>
        <label className="label-campo">ID de Viaje:</label>
        <input
          type="number"
          placeholder="Ej. 1"
          value={idViaje}
          onChange={(e) => setIdViaje(e.target.value)}
          className="input-campo"
          required
        />
      </div>

      <div>
        <label className="label-campo">Estado del Viaje:</label>
        <select
          value={estado}
          onChange={(e) => setEstado(e.target.value)}
          className="input-campo"
          required
        >
          <option value="Pendiente">Pendiente</option>
          <option value="Aceptado">Aceptado</option>
          <option value="Cancelado">Cancelado</option>
          <option value="Finalizado">Finalizado</option>
        </select>
      </div>

      <div>
        <label className="label-campo">Pago Total ($):</label>
        <input
          type="number"
          step="0.01"
          placeholder="0.00"
          value={pago}
          onChange={(e) => setPago(e.target.value)}
          className="input-campo"
          required
        />
      </div>

      <button type="submit" className="btn-principal">
        Guardar Cambios
      </button>

      {regresarHome && (
        <button type="button" onClick={regresarHome} className="btn-secundario" style={{ marginTop: '10px' }}>
          Regresar
        </button>
      )}
    </form>
  );
}