import TarjetaProducto from '../molecules/TarjetaProducto';

function GaleriaProductos({ productos, favoritos, onFavorito }) {
  return (
    <div className="galeria">
      {productos.map((producto) => (
        <TarjetaProducto
          key={producto.id}
          producto={producto}
          esFavorito={favoritos.includes(producto.id)}
          onFavorito={onFavorito}
        />
      ))}
    </div>
  );
}

export default GaleriaProductos;
