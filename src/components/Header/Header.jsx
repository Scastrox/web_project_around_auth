import { useState } from 'react';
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

  // controla el menú desplegable de móvil; solo Header lo necesita, así que el estado vive aquí y no en App
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function handleMenuClick() {
    // la forma funcional recibe el valor actual y devuelve el contrario: abierto ↔ cerrado
    setIsMenuOpen((isOpen) => !isOpen);
  }

  function handleSignOutClick() {
    // cerramos el menú para que no aparezca abierto la próxima vez que el usuario inicie sesión
    setIsMenuOpen(false);
    onSignOut();
  }

  return (
    <>
      {/* panel de móvil que aparece encima del encabezado; en escritorio el CSS lo oculta */}
      {isLoggedIn && isMenuOpen && (
        <div className="header__menu">
          <p className="header__email">{email}</p>
          <button className="header__button" type="button" onClick={handleSignOutClick}>
            Cerrar sesión
          </button>
        </div>
      )}
      <header className="header">
        <img className="header__logo" src={logo} alt="Logotipo de Around The U.S." />
        {isLoggedIn ? (
          <>
            {/* en escritorio se ven el email y el botón; en móvil el CSS los oculta y muestra el botón de menú */}
            <div className="header__user">
              <p className="header__email">{email}</p>
              <button className="header__button" type="button" onClick={handleSignOutClick}>
                Cerrar sesión
              </button>
            </div>
            <button
              className={`header__menu-button ${isMenuOpen ? 'header__menu-button_opened' : ''}`}
              type="button"
              aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              onClick={handleMenuClick}
            />
          </>
        ) : (
          <Link className="header__link" to={isSignupPage ? '/signin' : '/signup'}>
            {isSignupPage ? 'Iniciar sesión' : 'Regístrate'}
          </Link>
        )}
      </header>
    </>
  );
}

export default Header;
