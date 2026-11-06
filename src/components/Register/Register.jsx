import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Register(props) {
  // onRegister viene de App: Register solo recoge los datos, la petición a la API ocurre en App
  const { onRegister } = props;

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
    onRegister(email, password);
  }

  return (
    <section className="auth">
      <h1 className="auth__title">Regístrate</h1>
      <form className="auth__form" name="register-form" onSubmit={handleSubmit}>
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
          autoComplete="new-password"
          required
          value={password}
          onChange={handlePasswordChange}
        />
        <button className="auth__button" type="submit">
          Regístrate
        </button>
      </form>
      <p className="auth__text">
        ¿Ya eres miembro?{' '}
        <Link className="auth__link" to="/signin">
          Inicia sesión aquí
        </Link>
      </p>
    </section>
  );
}
