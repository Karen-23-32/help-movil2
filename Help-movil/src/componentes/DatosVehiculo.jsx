export default function DatosVehiculo({ usuario, handleChange, esConductor }) {
  if (!esConductor) return null;

  return (
    <div className="seccion-conductor">
      <h3 className="subtitulo-conductor">🚗 Datos del Vehículo</h3>
      
      {/* NUEVO CAMPO: Número de Licencia */}
      <div>
            <label className="label-campo">Número de Licencia de Conducir:</label>
            <input 
                type="text" 
                name="numeroLicencia"
                value={usuario.numeroLicencia || ''}
                onChange={handleChange}
                placeholder="Ej. LIC-12345678"
                className="input-campo"
                required={esConductor}
            />
     </div>

      <div className="fila-doble">
        <div className="columna-mitad">
          <label className="label-campo">Marca:</label>
          <input 
            type="text" 
            name="marcaAuto"
            value={usuario.marcaAuto || ''}
            onChange={handleChange}
            placeholder="Ej. Nissan"
            className="input-campo"
            required={esConductor}
          />
        </div>
        <div className="columna-mitad">
          <label className="label-campo">Modelo:</label>
          <input 
            type="text" 
            name="modeloAuto"
            value={usuario.modeloAuto || ''}
            onChange={handleChange}
            placeholder="Ej. Versa 2020"
            className="input-campo"
            required={esConductor}
          />
        </div>
      </div>

      <div className="fila-doble">
        <div className="columna-mitad">
          <label className="label-campo">Placas:</label>
          <input 
            type="text" 
            name="placasAuto"
            value={usuario.placasAuto || ''}
            onChange={handleChange}
            placeholder="Ej. ABC-123-A"
            className="input-campo"
            required={esConductor}
          />
        </div>
        <div className="columna-mitad">
          <label className="label-campo">Color:</label>
          <input 
            type="text" 
            name="colorAuto"
            value={usuario.colorAuto || ''}
            onChange={handleChange}
            placeholder="Ej. Rojo"
            className="input-campo"
            required={esConductor}
          />
        </div>
      </div>

      <div>
        <label className="label-campo">Asientos disponibles:</label>
        <input 
          type="number" 
          name="asientosAuto"
          value={usuario.asientosAuto || ''}
          onChange={handleChange}
          placeholder="Ej. 3"
          min="1"
          max="8"
          className="input-campo"
          required={esConductor}
        />
      </div>
    </div>
  );
}