import { Link, useLocation } from 'react-router-dom';
import logo from '../../images/logo_around.svg';

/* el encabezado cambia según el usuario:
- con sesión iniciada muestra su email y el botón para cerrar sesión
- sin sesión muestra un enlace a la otra página de autenticación */
function Header(props) {
  const { isLoggedIn, email, onSignOut } = props;
  // useLocation devuelve la URL actual; pathname es la ruta, por ejemplo "/signin"
  const { pathname } = useLocation();

  // en /signup el enlace lleva a /signin; en cualquier otra ruta lleva a /signup
  const isSignupPage = pathname === '/signup';

  return (
    <header className="header">
      <img className="header__logo" src={logo} alt="Logotipo de Around The U.S." />
      {isLoggedIn ? (
        <div className="header__user">
          <p className="header__email">{email}</p>
          <button className="header__button" type="button" onClick={onSignOut}>
            Cerrar sesión
          </button>
        </div>
      ) : (
        <Link className="header__link" to={isSignupPage ? '/signin' : '/signup'}>
          {isSignupPage ? 'Iniciar sesión' : 'Regístrate'}
        </Link>
      )}
    </header>
  );
}

export default Header;
