import { Link } from 'react-router-dom';
import Seccion from '../components/molecules/Seccion';

function NoEncontrada() {
  return (
    <main id="contenido">
      <Seccion titulo="Error 404">
        <p>La página que buscas no existe.</p>
        <Link to="/" className="btn-catalogo">Volver al inicio</Link>
      </Seccion>
    </main>
  );
}

export default NoEncontrada;
