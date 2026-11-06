import { useEffect, useState } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Header from './Header/Header.jsx';
import Main from './Main/Main.jsx';
import Footer from './Footer/Footer.jsx';
import ProtectedRoute from './ProtectedRoute/ProtectedRoute.jsx';
import Login from './Login/Login.jsx';
import Register from './Register/Register.jsx';
import InfoTooltip from './InfoTooltip/InfoTooltip.jsx';
import api from '../utils/api.js';
// "* as auth" agrupa todas las funciones exportadas de auth.js en un objeto: auth.register, auth.authorize...
import * as auth from '../utils/auth.js';
import CurrentUserContext from '../contexts/CurrentUserContext.js';

/* App concentra todo el estado de la aplicación y es el único componente
que habla con la API. Los demás reciben datos y funciones, y solo renderizan. */
function App() {
  const [currentUser, setCurrentUser] = useState({});
  // popup guarda el objeto { title, children } de la ventana abierta, o null si no hay ninguna
  const [popup, setPopup] = useState(null);
  const [cards, setCards] = useState([]);
  // indica si el usuario inició sesión; ProtectedRoute lo usa para dejarlo pasar a / o mandarlo a /signin
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  // estado del InfoTooltip: si está abierto y si debe mostrar éxito o error (se usa en registro y en login)
  const [isInfoTooltipOpen, setIsInfoTooltipOpen] = useState(false);
  const [isTooltipSuccess, setIsTooltipSuccess] = useState(false);
  // email del usuario autenticado, para mostrarlo en el encabezado
  const [userEmail, setUserEmail] = useState('');
  /* si al abrir la app hay un token guardado, hay que preguntarle al servidor si sigue siendo válido.
  mientras llega la respuesta, isCheckingToken es true y no se dibujan las rutas: así ProtectedRoute
  no manda a /signin a un usuario que sí tiene sesión.
  la función dentro de useState solo se ejecuta en el primer renderizado para calcular el valor inicial */
  const [isCheckingToken, setIsCheckingToken] = useState(
    () => localStorage.getItem('jwt') !== null
  );

  // useNavigate devuelve una función para cambiar de ruta desde el código, sin que el usuario haga clic
  const navigate = useNavigate();

  /* el array de dependencias vacío hace que la carga inicial ocurra una sola vez, al montar.
  sin él, cada setState provocaría otro renderizado y otra petición, en bucle infinito */
  useEffect(() => {
    /* getAppData lanza las dos peticiones a la vez con Promise.all y resuelve
    cuando ambas terminan, así que las dos respuestas llegan en el mismo array */
    api
      .getAppData()
      .then(([userData, initialCards]) => {
        setCurrentUser(userData);
        setCards(initialCards);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  // al montar App, recupera la sesión si hay un token guardado de una visita anterior
  useEffect(() => {
    const token = localStorage.getItem('jwt');
    if (!token) {
      return;
    }

    auth
      .checkToken(token)
      .then((res) => {
        setUserEmail(res.data.email);
        setIsLoggedIn(true);
      })
      .catch((err) => {
        // el token caducó o no es válido: lo borramos para no volver a intentarlo
        console.error(err);
        localStorage.removeItem('jwt');
      })
      .finally(() => {
        // finally se ejecuta tanto si la petición salió bien como si falló
        setIsCheckingToken(false);
      });
  }, []);

  /* en los dos casos se abre el InfoTooltip; lo único que cambia es si muestra éxito o error */
  function handleRegister(email, password) {
    auth
      .register(email, password)
      .then(() => {
        setIsTooltipSuccess(true);
        setIsInfoTooltipOpen(true);
      })
      .catch((err) => {
        console.error(err);
        setIsTooltipSuccess(false);
        setIsInfoTooltipOpen(true);
      });
  }

  function handleLogin(email, password) {
    auth
      .authorize(email, password)
      .then((data) => {
        if (data.token) {
          /* localStorage guarda datos en el navegador y sobreviven a recargar la página;
          lo usaremos para recordar la sesión cuando el usuario vuelva */
          localStorage.setItem('jwt', data.token);
          setUserEmail(email);
          setIsLoggedIn(true);
          navigate('/');
        }
      })
      .catch((err) => {
        // según el diseño de Figma, un inicio de sesión fallido también muestra el InfoTooltip de error
        console.error(err);
        setIsTooltipSuccess(false);
        setIsInfoTooltipOpen(true);
      });
  }

  // cerrar sesión deshace lo que hizo handleLogin: borra el token y limpia el estado
  function handleSignOut() {
    localStorage.removeItem('jwt');
    setIsLoggedIn(false);
    setUserEmail('');
    navigate('/signin');
  }

  function handleCloseInfoTooltip() {
    setIsInfoTooltipOpen(false);
    // tras un registro exitoso, el siguiente paso natural es iniciar sesión
    if (isTooltipSuccess) {
      navigate('/signin');
    }
  }

  function handleOpenPopup(popupToOpen) {
    setPopup(popupToOpen);
  }

  function handleClosePopup() {
    setPopup(null);
  }

  /* en los tres formularios el cierre va dentro del .then: así la ventana espera
  la confirmación del servidor y sigue abierta si la petición falla */
  function handleUpdateUser(data) {
    api
      .updateUserInfo(data)
      .then((newData) => {
        // el endpoint devuelve el usuario completo, así que reemplazamos todo currentUser
        setCurrentUser(newData);
        handleClosePopup();
      })
      .catch((err) => {
        console.error(err);
      });
  }

  function handleUpdateAvatar(data) {
    api
      // updateAvatar espera la URL suelta, no el objeto que arma el formulario
      .updateAvatar(data.avatar)
      .then((newData) => {
        setCurrentUser(newData);
        handleClosePopup();
      })
      .catch((err) => {
        console.error(err);
      });
  }

  function handleAddPlaceSubmit(data) {
    api
      .addCard(data)
      .then((newCard) => {
        // newCard va delante para que la tarjeta aparezca al principio de la galería
        setCards((state) => [newCard, ...state]);
        handleClosePopup();
      })
      .catch((err) => {
        console.error(err);
      });
  }

  /* las tres operaciones sobre cards construyen un array nuevo en lugar de modificar
  el existente: React compara por referencia y no volvería a renderizar si mutáramos.
  la forma funcional (state) => ... lee el array más reciente, no el capturado al lanzar la petición */
  function handleCardLike(card) {
    const isLiked = card.isLiked;

    api
      .changeLikeStatus(card._id, !isLiked)
      .then((newCard) => {
        // el servidor devuelve la tarjeta ya actualizada y sustituye a la anterior
        setCards((state) =>
          state.map((currentCard) => (currentCard._id === card._id ? newCard : currentCard))
        );
      })
      .catch((err) => {
        console.error(err);
      });
  }

  function handleCardDelete(card) {
    api
      .deleteCard(card._id)
      .then(() => {
        setCards((state) => state.filter((currentCard) => currentCard._id !== card._id));
        handleClosePopup();
      })
      .catch((err) => {
        console.error(err);
      });
  }

  // mientras se valida el token no mostramos nada; la respuesta suele tardar una fracción de segundo
  if (isCheckingToken) {
    return null;
  }

  return (
    /* por contexto viajan los datos y funciones que necesitan los formularios, que están anidados varios niveles
    más abajo; por props va lo que Main usa directamente para renderizar */
    <CurrentUserContext.Provider
      value={{ currentUser, handleUpdateUser, handleUpdateAvatar, handleAddPlaceSubmit }}
    >
      <div className="page">
        <Header isLoggedIn={isLoggedIn} email={userEmail} onSignOut={handleSignOut} />
        {/* Routes revisa la URL actual y renderiza solo el Route cuyo path coincide */}
        <Routes>
          <Route
            path="/"
            element={
              <ProtectedRoute isLoggedIn={isLoggedIn}>
                <Main
                  popup={popup}
                  onOpenPopup={handleOpenPopup}
                  onClosePopup={handleClosePopup}
                  cards={cards}
                  onCardLike={handleCardLike}
                  onCardDelete={handleCardDelete}
                />
              </ProtectedRoute>
            }
          />
          <Route path="/signin" element={<Login onLogin={handleLogin} />} />
          <Route path="/signup" element={<Register onRegister={handleRegister} />} />
          {/* "*" atrapa cualquier otra ruta: el usuario autorizado va a /, el resto a /signin */}
          <Route path="*" element={<Navigate to={isLoggedIn ? '/' : '/signin'} replace />} />
        </Routes>
        <Footer />
        {/* el InfoTooltip vive en App porque es App quien sabe si el registro salió bien o mal */}
        {isInfoTooltipOpen && (
          <InfoTooltip isSuccess={isTooltipSuccess} onClose={handleCloseInfoTooltip} />
        )}
      </div>
    </CurrentUserContext.Provider>
  );
}

export default App;
