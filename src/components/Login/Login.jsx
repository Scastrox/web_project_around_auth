import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Login() {
  // componentes controlados: React guarda lo que el usuario escribe en cada campo
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleEmailChange(evt) {
    setEmail(evt.target.value);
  }

  function handlePasswordChange(evt) {
    setPassword(evt.target.value);
  }

  function handleSubmit(evt) {
    // evita que el navegador recargue la página al enviar el formulario
    evt.preventDefault();
    // la petición de inicio de sesión se conectará después, con las funciones de utils/auth.js
  }

  return (
    <section className="auth">
      <h1 className="auth__title">Inicia sesión</h1>
      <form className="auth__form" name="login-form" onSubmit={handleSubmit}>
        <input
          className="auth__input"
          type="email"
          name="email"
          placeholder="Correo electrónico"
          autoComplete="email"
          required
          value={email}
          onChange={handleEmailChange}
        />
        <input
          className="auth__input"
          type="password"
          name="password"
          placeholder="Contraseña"
          autoComplete="current-password"
          required
          value={password}
          onChange={handlePasswordChange}
        />
        <button className="auth__button" type="submit">
          Inicia sesión
        </button>
      </form>
      <p className="auth__text">
        ¿Aún no eres miembro?{' '}
        {/* Link cambia la URL sin recargar la página, a diferencia de una etiqueta <a> */}
        <Link className="auth__link" to="/signup">
          Regístrate aquí
        </Link>
      </p>
    </section>
  );
}
