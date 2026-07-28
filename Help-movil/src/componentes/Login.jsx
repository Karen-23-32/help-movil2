export default function Login({ correoLogin, setCorreoLogin, passwordLogin, setPasswordLogin, manejarLogin, setVista }) {
  return (
    <form onSubmit={manejarLogin} className="formulario-flex">
      <div className="encabezado-seccion">
        <h2 className="titulo-seccion">🔑 Iniciar Sesión</h2>
        <p className="subtitulo-seccion">Help-móvil</p>
      </div>

      <div>
        <label className="label-campo">Correo Institucional:</label>
        <input
          type="email"
          placeholder="usuario@utpuebla.edu.mx"
          value={correoLogin}
          onChange={(e) => setCorreoLogin(e.target.value)}
          className="input-campo"
          required
        />
      </div>

      <div>
        <label className="label-campo">Contraseña:</label>
        <input
          type="password"
          placeholder="••••••••"
          value={passwordLogin}
          onChange={(e) => setPasswordLogin(e.target.value)}
          className="input-campo"
          required
        />
      </div>

      <button type="submit" className="btn-principal">
        Iniciar Sesión
      </button>

      <hr className="separador" />

      <button
        type="button"
        onClick={() => setVista('registro')}
        className="btn-secundario"
      >
        ¿No tienes cuenta? Regístrate aquí
      </button>
    </form>
  );
}