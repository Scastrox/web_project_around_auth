import { Navigate } from 'react-router-dom';

/* ProtectedRoute decide si se muestra el contenido que envuelve o si se redirige.
si el usuario no ha iniciado sesión, Navigate lo manda a /signin; replace sustituye
la entrada del historial, así el botón "atrás" no lo devuelve a la ruta protegida */
export default function ProtectedRoute(props) {
  const { isLoggedIn, children } = props;

  if (!isLoggedIn) {
    return <Navigate to="/signin" replace />;
  }

  return children;
}
