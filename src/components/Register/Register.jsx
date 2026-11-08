import { useState } from 'react';
import { Link } from 'react-router-dom';
import useFormValidation from '../../utils/useFormValidation.js';

export default function Register(props) {
  // onRegister viene de App: Register solo recoge los datos, la petición a la API ocurre en App
  const { onRegister } = props;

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
    onRegister(email, password);
  }

  return (
    <section className="auth">
      <h1 className="auth__title">Regístrate</h1>
      {/* noValidate desactiva los avisos emergentes del navegador: los errores se muestran en los span */}
      <form className="auth__form" name="register-form" noValidate onSubmit={handleSubmit}>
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
            autoComplete="new-password"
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
