import { useState, useEffect } from 'react';
import './App.css';
import Login from "./componentes/Login";
import Registro from "./componentes/Registro";
import Home from "./componentes/Home";
import FinalizarViaje from './componentes/FinalizarViaje';

export default function App() {
  const [vista, setVista] = useState('login');
  const [usuarioRegistrado, setUsuarioRegistrado] = useState(null);

  const [correoLogin, setCorreoLogin] = useState('');
  const [passwordLogin, setPasswordLogin] = useState('');

  // Estados globales para los viajes, solicitudes y finalizaciones de Help Móvil
  const [viajes, setViajes] = useState([]);
  const [solicitudes, setSolicitudes] = useState([]);
  const [finalizaciones, setFinalizaciones] = useState([]);

  useEffect(() => {
    const datosGuardados = localStorage.getItem('usuarioRegistrado');
    if (datosGuardados) {
      setUsuarioRegistrado(JSON.parse(datosGuardados));
    }

    const viajesGuardados = localStorage.getItem('listaViajes');
    const solicitudesGuardadas = localStorage.getItem('listaSolicitudes');
    const finalizacionesGuardadas = localStorage.getItem('listaFinalizaciones');

    if (viajesGuardados) {
      try { setViajes(JSON.parse(viajesGuardados)); } catch (e) { console.error(e); }
    }
    if (solicitudesGuardadas) {
      try { setSolicitudes(JSON.parse(solicitudesGuardadas)); } catch (e) { console.error(e); }
    }
    if (finalizacionesGuardadas) {
      try { setFinalizaciones(JSON.parse(finalizacionesGuardadas)); } catch (e) { console.error(e); }
    }
  }, []);

  // Actualizar el estatus de las solicitudes (Aceptar / Rechazar)
  const manejarActualizarSolicitud = (idSolicitud, nuevoEstado) => {
    const solicitudesActualizadas = solicitudes.map(s => {
      const coincideId = s.idSolicitud && idSolicitud && String(s.idSolicitud) === String(idSolicitud);
      const coincideAlternativo = s.id && idSolicitud && String(s.id) === String(idSolicitud);

      if (coincideId || coincideAlternativo) {
        return { ...s, estado: nuevoEstado };
      }
      return s;
    });
    setSolicitudes(solicitudesActualizadas);
    localStorage.setItem('listaSolicitudes', JSON.stringify(solicitudesActualizadas));
  };

  // Función robusta para Editar Viaje (refleja cambios en Buscar y Mis Viajes)
  const manejarActualizarViaje = (idViaje, nuevosDatos) => {
    const viajesActualizados = viajes.map(v => {
      const idUnico = v.idViaje || v.id;
      if (String(idUnico) === String(idViaje)) {
        return { ...v, ...nuevosDatos };
      }
      return v;
    });
    setViajes(viajesActualizados);
    localStorage.setItem('listaViajes', JSON.stringify(viajesActualizados));
  };

  // Función robusta para Eliminar Viaje por completo (lo borra de publicaciones, buscador y sus solicitudes)
  const manejarEliminarViaje = (idViaje) => {
    const viajesActualizados = viajes.filter(v => {
      const idUnico = v.idViaje || v.id;
      return String(idUnico) !== String(idViaje);
    });
    setViajes(viajesActualizados);
    localStorage.setItem('listaViajes', JSON.stringify(viajesActualizados));

    const solicitudesActualizadas = solicitudes.filter(s => String(s.idViaje) !== String(idViaje));
    setSolicitudes(solicitudesActualizadas);
    localStorage.setItem('listaSolicitudes', JSON.stringify(solicitudesActualizadas));
  };

  const manejarEnviarSolicitud = (nuevaSolicitud) => {
    const solicitudesActualizadas = [...solicitudes, nuevaSolicitud];
    setSolicitudes(solicitudesActualizadas);
    localStorage.setItem('listaSolicitudes', JSON.stringify(solicitudesActualizadas));
  };

  const manejarCrearViaje = (nuevoViaje) => {
    const viajesActualizados = [...viajes, nuevoViaje];
    setViajes(viajesActualizados);
    localStorage.setItem('listaViajes', JSON.stringify(viajesActualizados));
  };

  // Función para registrar la finalización del viaje y actualizar sus solicitudes
  const manejarFinalizarViaje = (datosFinalizacion) => {
    // 1. Guardar en finalizaciones (tabla finalizar_viaje)
    const finalizacionesActualizadas = [...finalizaciones, datosFinalizacion];
    setFinalizaciones(finalizacionesActualizadas);
    localStorage.setItem('listaFinalizaciones', JSON.stringify(finalizacionesActualizadas));

    // 2. Actualizar el estado del viaje a 'Finalizado'
    const viajesActualizados = viajes.map(v => {
      const idUnico = v.idViaje || v.id;
      const coincideId = idUnico && datosFinalizacion.idViaje && String(idUnico) === String(datosFinalizacion.idViaje);
      const coincideRuta = v.origen?.toLowerCase() === datosFinalizacion.origen?.toLowerCase() &&
                           v.destino?.toLowerCase() === datosFinalizacion.destino?.toLowerCase();

      if (coincideId || coincideRuta) {
        return { ...v, estado: 'Finalizado' };
      }
      return v;
    });
    setViajes(viajesActualizados);
    localStorage.setItem('listaViajes', JSON.stringify(viajesActualizados));

    // 3. Forzar a que la solicitud del pasajero asociada a este viaje cambie a 'Finalizado'
    const solicitudesActualizadas = solicitudes.map(s => {
      const idViajeSolicitud = String(s.idViaje || s.viajeId || '');
      const idFinalizacion = String(datosFinalizacion.idViaje || '');
      
      const coincideId = idViajeSolicitud && idFinalizacion && (idViajeSolicitud === idFinalizacion);
      
      const viajeAsociado = viajes.find(v => String(v.idViaje || v.id) === idViajeSolicitud);
      
      const coincideRuta = (viajeAsociado && datosFinalizacion.origen && 
                           viajeAsociado.origen?.toLowerCase() === datosFinalizacion.origen?.toLowerCase() &&
                           viajeAsociado.destino?.toLowerCase() === datosFinalizacion.destino?.toLowerCase()) ||
                           (s.origen?.toLowerCase() === datosFinalizacion.origen?.toLowerCase() &&
                            s.destino?.toLowerCase() === datosFinalizacion.destino?.toLowerCase());

      if (coincideId || coincideRuta) {
        return { ...s, estado: 'Finalizado' };
      }
      return s;
    });
    setSolicitudes(solicitudesActualizadas);
    localStorage.setItem('listaSolicitudes', JSON.stringify(solicitudesActualizadas));

    alert("¡Viaje finalizado y pago registrado con éxito!");
    setVista('home');
  };

  const manejarRegistro = (datosFormularioRegistro) => {
    localStorage.setItem('usuarioRegistrado', JSON.stringify(datosFormularioRegistro));
    setUsuarioRegistrado(datosFormularioRegistro);
    alert(`¡Usuario ${datosFormularioRegistro.nombre} registrado con éxito! Ahora inicia sesión.`);
    setCorreoLogin('');
    setPasswordLogin('');
    setVista('login');
  };

  const manejarLogin = (e) => {
    e.preventDefault();
    if (usuarioRegistrado) {
      if (
        correoLogin.trim().toLowerCase() === usuarioRegistrado.correo.trim().toLowerCase() &&
        passwordLogin === usuarioRegistrado.contrasena
      ) {
        setVista('home');
      } else {
        alert('Correo o contraseña incorrectos.');
      }
    } else {
      alert('No hay ningún usuario registrado aún. Por favor regístrate.');
    }
  };

  const actualizarDatosUsuario = (nuevosDatos) => {
    setUsuarioRegistrado(nuevosDatos);
    localStorage.setItem('usuarioRegistrado', JSON.stringify(nuevosDatos));
  };

  const cerrarSesion = () => {
    setCorreoLogin('');
    setPasswordLogin('');
    setVista('login');
  };

  return (
    <div className="contenedor-padre">
      <div className="tarjeta-card">
        {vista === 'login' && (
          <Login 
            correoLogin={correoLogin}
            setCorreoLogin={setCorreoLogin}
            passwordLogin={passwordLogin}
            setPasswordLogin={setPasswordLogin}
            manejarLogin={manejarLogin}
            setVista={setVista}
          />
        )}

        {vista === 'registro' && (
          <Registro 
            alRegistrar={manejarRegistro}
            cambiarAInicioSesion={() => setVista('login')}
          />
        )}

        {vista === 'home' && (
          <Home 
            usuarioDatos={usuarioRegistrado} 
            alActualizarUsuario={actualizarDatosUsuario}
            cerrarSesion={cerrarSesion} 
            viajes={viajes}
            solicitudes={solicitudes}
            alCrearViaje={manejarCrearViaje}
            alEnviarSolicitud={manejarEnviarSolicitud}
            onActualizarSolicitud={manejarActualizarSolicitud}
            onActualizarViaje={manejarActualizarViaje}
            onEliminarViaje={manejarEliminarViaje}
            irAFinalizarViaje={() => setVista('finalizar')}
          />
        )}

        {vista === 'finalizar' && (
          <FinalizarViaje 
            onFinalizar={manejarFinalizarViaje}
            regresarHome={() => setVista('home')}
          />
        )}
      </div>
    </div>
  );
}