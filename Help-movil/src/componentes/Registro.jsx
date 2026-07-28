import { useState } from 'react';
import DatosVehiculo from './DatosVehiculo';

// URL de tu servidor backend que se conecta a la Base de Datos
const API_URL = 'http://localhost:3000/api'; 

export default function Registro({ alIniciarSesionExitoso }) {
  const [datosFormulario, setDatosFormulario] = useState({
    matricula: '',
    nombre: '',
    apellidoPaterno: '',
    apellidoMaterno: '',
    correo: '',
    contrasena: '',
    telefono: '',
    idTipo: 1, 
    fotoPerfil: '',
    marca: '',
    modelo: '',
    placa: '',
    color: ''
  });

  const [modo, setModo] = useState('registro'); // 'registro' o 'login'
  const [mensaje, setMensaje] = useState('');
  const [cargando, setCargando] = useState(false);

  const handleChange = (e) => {
    setDatosFormulario({
      ...datosFormulario,
      [e.target.name]: e.target.value
    });
  };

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

  // Manejador central que conecta con la Base de Datos
  const manejarEnvio = async (e) => {
    e.preventDefault();
    setMensaje('');

    if (!datosFormulario.correo || !datosFormulario.contrasena) {
      setMensaje('Por favor, ingresa al menos tu correo y contraseña.');
      return;
    }

    setCargando(true);

    try {
      if (modo === 'login') {
        // --- PETICIÓN DE INICIO DE SESIÓN A LA BD ---
        const respuesta = await fetch(`${API_URL}/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            correo: datosFormulario.correo,
            contrasena: datosFormulario.contrasena
          })
        });

        const resultado = await respuesta.json();

        if (respuesta.ok) {
          // Si el usuario existe en la BD, mandamos sus datos hacia arriba (ej. al componente App)
          alIniciarSesionExitoso(resultado);
        } else {
          setMensaje(resultado.mensaje || 'Correo o contraseña incorrectos.');
        }

      } else {
        // --- PETICIÓN DE NUEVO REGISTRO A LA BD ---
        if (!datosFormulario.matricula || !datosFormulario.nombre) {
          setMensaje('Completa los campos obligatorios para registrarte.');
          setCargando(false);
          return;
        }

        const respuesta = await fetch(`${API_URL}/usuarios`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(datosFormulario)
        });

        const resultado = await respuesta.json();

        if (respuesta.ok) {
          alert('¡Registro exitoso en la base de datos!');
          alIniciarSesionExitoso(resultado); // Entra directamente a la app
        } else {
          setMensaje(resultado.mensaje || 'Error al registrarse. Quizá el correo ya existe.');
        }
      }
    } catch (error) {
      console.error("Error de conexión con la BD:", error);
      setMensaje('No se pudo conectar con el servidor de la base de datos.');
    } finally {
      setCargando(false);
    }
  };

  const esConductor = Number(datosFormulario.idTipo) === 2 || Number(datosFormulario.idTipo) === 3;

  return (
    <form onSubmit={manejarEnvio} className="formulario-flex">
      <div className="encabezado-seccion">
        <h2 className="titulo-seccion">
          {modo === 'registro' ? '📝 Registro en Help-móvil' : '🔑 Iniciar Sesión'}
        </h2>
        <p className="subtitulo-seccion">
          {modo === 'registro' ? 'Crea tu cuenta nueva en la BD' : 'Accede con tus datos guardados'}
        </p>
      </div>

      {mensaje && (
        <div className="mensaje-error" style={{ color: 'red', textAlign: 'center', marginBottom: '10px', fontWeight: 'bold' }}>
          {mensaje}
        </div>
      )}

      {/* Si estamos en modo registro, pedimos todos los datos extra */}
      {modo === 'registro' && (
        <>
          <div>
            <label className="label-campo">Fotografía de Perfil:</label>
            {datosFormulario.fotoPerfil && (
              <div className="contenedor-vista-previa" style={{ marginBottom: '10px', textAlign: 'center' }}>
                <img 
                  src={datosFormulario.fotoPerfil} 
                  alt="Vista previa" 
                  style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #9333ea' }}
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
            <label className="label-campo">Matrícula:</label>
            <input 
              type="text" 
              name="matricula"
              value={datosFormulario.matricula}
              onChange={handleChange}
              placeholder="Ej. utp0208988"
              className="input-campo"
              required={modo === 'registro'}
            />
          </div>

          <div>
            <label className="label-campo">Nombre:</label>
            <input 
              type="text" 
              name="nombre"
              value={datosFormulario.nombre}
              onChange={handleChange}
              className="input-campo"
              required={modo === 'registro'}
            />
          </div>

          <div className="fila-doble">
            <div className="columna-mitad">
              <label className="label-campo">A. Paterno:</label>
              <input 
                type="text" 
                name="apellidoPaterno"
                value={datosFormulario.apellidoPaterno}
                onChange={handleChange}
                className="input-campo"
                required={modo === 'registro'}
              />
            </div>
            <div className="columna-mitad">
              <label className="label-campo">A. Materno:</label>
              <input 
                type="text" 
                name="apellidoMaterno"
                value={datosFormulario.apellidoMaterno}
                onChange={handleChange}
                className="input-campo"
                required={modo === 'registro'}
              />
            </div>
          </div>
        </>
      )}

      {/* Campos obligatorios tanto para login como para registro */}
      <div>
        <label className="label-campo">Correo Institucional:</label>
        <input 
          type="email" 
          name="correo"
          value={datosFormulario.correo}
          onChange={handleChange}
          placeholder="usuario@utpuebla.edu.mx"
          className="input-campo"
          required
        />
      </div>

      <div>
        <label className="label-campo">Contraseña:</label>
        <input 
          type="password" 
          name="contrasena"
          value={datosFormulario.contrasena}
          onChange={handleChange}
          placeholder="••••••••"
          className="input-campo"
          required
        />
      </div>

      {/* Campos adicionales solo si es registro completo */}
      {modo === 'registro' && (
        <>
          <div>
            <label className="label-campo">Teléfono:</label>
            <input 
              type="tel" 
              name="telefono"
              value={datosFormulario.telefono}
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

          {esConductor && (
            <DatosVehiculo 
              usuario={datosFormulario} 
              handleChange={handleChange} 
              esConductor={esConductor} 
            />
          )}
        </>
      )}

      <button type="submit" className="btn-principal" disabled={cargando}>
        {cargando ? 'Conectando a BD...' : (modo === 'registro' ? 'Registrarse' : 'Iniciar Sesión')}
      </button>

      <hr className="separador" style={{ margin: '15px 0' }} />

      {/* Botón alternador para cambiar entre modo registro y modo login dinámicamente */}
      <button 
        type="button" 
        onClick={() => {
          setModo(modo === 'registro' ? 'login' : 'registro');
          setMensaje('');
        }}
        className="btn-secundario"
        style={{ background: 'transparent', border: 'none', color: '#7e22ce', cursor: 'pointer', width: '100%', fontWeight: 'bold' }}
      >
        {modo === 'registro' 
          ? '¿Ya tienes una cuenta? Inicia sesión aquí' 
          : '¿No tienes cuenta? Regístrate aquí'}
      </button>
    </form>
  );
}