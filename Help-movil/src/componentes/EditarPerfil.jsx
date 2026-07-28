import { useState } from 'react';
import DatosVehiculo from './DatosVehiculo';

// URL de tu servidor backend conectado a la Base de Datos
const API_URL = 'http://localhost:3000/api';

export default function EditarPerfil({ usuarioActual, alGuardarCambios }) {
  // Inicializamos el formulario con los datos actuales del usuario
  const [datosFormulario, setDatosFormulario] = useState(usuarioActual);
  const [mensaje, setMensaje] = useState('');
  const [cargando, setCargando] = useState(false);

  const handleChange = (e) => {
    setDatosFormulario({
      ...datosFormulario,
      [e.target.name]: e.target.value
    });
  };

  // Función para manejar la subida y conversión de la nueva foto a Base64
  const handleImagenChange = (e) => {
    const archivo = e.target.files[0];
    if (archivo) {
      const lector = new FileReader();
      lector.onloadend = () => {
        setDatosFormulario(prev => ({
          ...prev,
          fotoPerfil: lector.result
        }));
      };
      lector.readAsDataURL(archivo);
    }
  };

  // Función para actualizar en la Base de Datos mediante la API
  const manejarEnvio = async (e) => {
    e.preventDefault();
    setMensaje('');
    setCargando(true);

    try {
      const idUsuario = usuarioActual?.id || usuarioActual?.idUsuario || usuarioActual?.matricula;

      const respuesta = await fetch(`${API_URL}/usuarios/${idUsuario}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(datosFormulario)
      });

      if (respuesta.ok) {
        const usuarioActualizado = await respuesta.json();
        alGuardarCambios(usuarioActualizado || datosFormulario);
        setMensaje('¡Perfil actualizado en la base de datos con éxito!');
      } else {
        setMensaje('Error al actualizar los datos en la base de datos.');
      }
    } catch (error) {
      console.error("Error de conexión con la BD:", error);
      setMensaje('No se pudo conectar con el servidor para guardar los cambios.');
    } finally {
      setCargando(false);
      // Ocultar mensaje después de 3 segundos
      setTimeout(() => {
        setMensaje('');
      }, 3000);
    }
  };

  const esConductor = Number(datosFormulario.idTipo) === 2 || Number(datosFormulario.idTipo) === 3;

  return (
    <form onSubmit={manejarEnvio} className="formulario-flex">
      <div className="encabezado-seccion">
        <h2 className="titulo-seccion">✏️ Editar Perfil</h2>
        <p className="subtitulo-seccion">Modifica tus datos personales en la BD</p>
      </div>

      {mensaje && <div className="mensaje-exito" style={{ textAlign: 'center', fontWeight: 'bold', margin: '10px 0' }}>{mensaje}</div>}

      {/* --- SECCIÓN DE FOTOGRAFÍA Y VISTA PREVIA --- */}
      <div>
        <label className="label-campo">Fotografía de Perfil:</label>
        {datosFormulario.fotoPerfil && (
          <div className="contenedor-vista-previa" style={{ marginBottom: '10px' }}>
            <img 
              src={datosFormulario.fotoPerfil} 
              alt="Vista previa de perfil" 
              className="vista-previa-foto" 
            />
          </div>
        )}
        <input 
          type="file" 
          accept="image/*" 
          onChange={handleImagenChange}
          className="input-campo input-archivo"
        />
      </div>

      <div>
        <label className="label-campo">Nombre:</label>
        <input 
          type="text" 
          name="nombre"
          value={datosFormulario.nombre || ''}
          onChange={handleChange}
          className="input-campo"
          required
        />
      </div>

      <div className="fila-doble">
        <div className="columna-mitad">
          <label className="label-campo">A. Paterno:</label>
          <input 
            type="text" 
            name="apellidoPaterno"
            value={datosFormulario.apellidoPaterno || ''}
            onChange={handleChange}
            className="input-campo"
            required
          />
        </div>
        <div className="columna-mitad">
          <label className="label-campo">A. Materno:</label>
          <input 
            type="text" 
            name="apellidoMaterno"
            value={datosFormulario.apellidoMaterno || ''}
            onChange={handleChange}
            className="input-campo"
            required
          />
        </div>
      </div>

      <div>
        <label className="label-campo">Teléfono:</label>
        <input 
          type="tel" 
          name="telefono"
          value={datosFormulario.telefono || ''}
          onChange={handleChange}
          className="input-campo"
          required
        />
      </div>

      <div>
        <label className="label-campo">Rol en la app:</label>
        <select 
          name="idTipo" 
          value={datosFormulario.idTipo} 
          onChange={handleChange} 
          className="input-campo select-rol"
        >
          <option value={1}>🙋‍♀️ Pasajero</option>
          <option value={2}>🚗 Conductor</option>
          <option value={3}>🔄 Pasajero / Conductor</option>
        </select>
      </div>

      {/* Reutilizamos el subcomponente del vehículo */}
      {esConductor && (
        <DatosVehiculo 
          usuario={datosFormulario} 
          handleChange={handleChange} 
          esConductor={esConductor} 
        />
      )}

      <button type="submit" className="btn-principal" disabled={cargando}>
        {cargando ? 'Guardando en BD...' : 'Guardar Cambios'}
      </button>
    </form>
  );
}