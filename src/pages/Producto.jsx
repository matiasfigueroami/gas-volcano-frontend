import { Link, useParams } from 'react-router-dom';
import DetalleProducto from '../components/organisms/DetalleProducto';

function Producto({ productos, onAgregar }) {
  const { id } = useParams();
  const producto = productos.find((p) => p.id === Number(id));

  if (!producto) {
    return (
      <main id="contenido">
        <h2>Producto no encontrado</h2>
        <Link to="/productos">Volver a productos</Link>
      </main>
    );
  }

  return (
    <main id="contenido">
      <div className="migas"><Link to="/productos">← Volver a productos</Link></div>
      <DetalleProducto producto={producto} onAgregar={onAgregar} />
    </main>
  );
}

export default Producto;
