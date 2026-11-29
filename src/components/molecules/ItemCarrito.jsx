import Precio from '../atoms/Precio';

function ItemCarrito({ item, onQuitar }) {
  return (
    <div className="item-carrito">
      <img src={item.imagen} alt={item.nombre} />
      <div>
        <h4>{item.nombre}</h4>
        <p>Cantidad: {item.cantidad}</p>
      </div>
      <Precio valor={item.precio * item.cantidad} />
      <button type="button" className="btn-quitar" onClick={() => onQuitar(item.id)}>Quitar</button>
    </div>
  );
}

export default ItemCarrito;
