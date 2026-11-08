import { useState } from 'react';
import { Link } from 'react-router-dom';
import useFormValidation from '../../utils/useFormValidation.js';

export default function Login(props) {
  // onLogin viene de App: Login solo recoge los datos, la petición a la API ocurre en App
  const { onLogin } = props;

  // componentes controlados: React guarda lo que el usuario escribe en cada campo
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  // errores de cada campo y validez del formulario completo
  const { errors, isValid, validateInput } = useFormValidation();

  function handleEmailChange(evt) {
    setEmail(evt.target.value);
    validateInput(evt);
  }

  function handlePasswordChange(evt) {
    setPassword(evt.target.value);
    validateInput(evt);
  }

  function handleSubmit(evt) {
    // evita que el navegador recargue la página al enviar el formulario
    evt.preventDefault();
    onLogin(email, password);
  }

  return (
    <section className="auth">
      <h1 className="auth__title">Inicia sesión</h1>
      {/* noValidate desactiva los avisos emergentes del navegador: los errores se muestran en los span */}
      <form className="auth__form" name="login-form" noValidate onSubmit={handleSubmit}>
        <div className="auth__field">
          <input
            className={`auth__input ${errors.email ? 'auth__input_type_error' : ''}`}
            type="email"
            name="email"
            placeholder="Correo electrónico"
            autoComplete="email"
            required
            value={email}
            onChange={handleEmailChange}
          />
          <span className="auth__error">{errors.email}</span>
        </div>
        <div className="auth__field">
          <input
            className={`auth__input ${errors.password ? 'auth__input_type_error' : ''}`}
            type="password"
            name="password"
            placeholder="Contraseña"
            autoComplete="current-password"
            required
            value={password}
            onChange={handlePasswordChange}
          />
          <span className="auth__error">{errors.password}</span>
        </div>
        <button
          className={`auth__button ${isValid ? '' : 'auth__button_disabled'}`}
          type="submit"
          disabled={!isValid}
        >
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
