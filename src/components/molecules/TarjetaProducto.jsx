import { Link } from 'react-router-dom';
import Precio from '../atoms/Precio';
import Insignia from '../atoms/Insignia';
import BotonFavorito from '../atoms/BotonFavorito';

function TarjetaProducto({ producto, esFavorito, onFavorito }) {
  return (
    <article className="tarjeta">
      <BotonFavorito activo={esFavorito} onClick={() => onFavorito(producto.id)} />
      <div className="espacio-imagen">
        <img src={producto.imagen} alt={producto.nombre} />
      </div>
      <div className="marca-logo">
        {producto.categoria === 'Accesorio' ? 'ACCESORIOS' : 'PROPANO'} <span>GAS LP</span>
      </div>
      <div className="tipo-gas">VOLCANO GAS</div>
      <Insignia texto={producto.peso} />
      <h3>{producto.nombre}</h3>
      <p>{producto.descripcion}</p>
      <Precio valor={producto.precio} />
      <div className="contenedor-boton">
        <Link to={`/producto/${producto.id}`} className="btn-catalogo">Ver más</Link>
      </div>
    </article>
  );
}

export default TarjetaProducto;
