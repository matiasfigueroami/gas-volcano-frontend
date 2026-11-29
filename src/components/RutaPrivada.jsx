import { Navigate } from 'react-router-dom';

function leerUsuario() {
  try {
    return JSON.parse(localStorage.getItem('usuario'));
  } catch {
    return null;
  }
}

// Sin sesión: va al login.
// Con la prop rol (por ejemplo rol="ADMIN"): si el usuario tiene otro rol, vuelve al inicio.
function RutaPrivada({ children, rol }) {
  const usuario = leerUsuario();
  if (!usuario) {
    return <Navigate to="/login" />;
  }
  if (rol && usuario.rol !== rol) {
    return <Navigate to="/" />;
  }
  return children;
}

export default RutaPrivada;
