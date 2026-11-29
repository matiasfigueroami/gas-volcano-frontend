import { useNavigate } from 'react-router-dom';
import Seccion from '../components/molecules/Seccion';
import FormularioLogin from '../components/organisms/FormularioLogin';

function Login({ onLogin }) {
  const navigate = useNavigate();

  async function iniciarSesion(email, password) {
    const correcto = await onLogin(email, password);
    if (correcto) {
      // ADMIN entra al panel de control; USER, a su perfil
      const usuario = JSON.parse(localStorage.getItem('usuario'));
      navigate(usuario?.rol === 'ADMIN' ? '/admin' : '/perfil');
    }
    return correcto;
  }

  return (
    <main id="contenido">
      <Seccion titulo="Inicio de Sesión">
        <FormularioLogin onLogin={iniciarSesion} />
      </Seccion>
    </main>
  );
}

export default Login;
