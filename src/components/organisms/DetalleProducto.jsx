import { useState } from 'react';
import ControlCantidad from '../molecules/ControlCantidad';

function DetalleProducto({ producto, onAgregar }) {
  const [cantidad, setCantidad] = useState(1);

  function restar() {
    if (cantidad > 1) setCantidad(cantidad - 1);
  }

  function sumar() {
    if (cantidad < 10) setCantidad(cantidad + 1);
  }

  return (
    <section className="producto-container">
      <div className="producto-imagen">
        <img src={producto.imagen} alt={producto.nombre} />
      </div>

      <div className="producto-info">
        <span className="etiqueta">{producto.categoria} · GAS LP</span>
        <h2>{producto.nombre}</h2>
        <p className="descripcion">{producto.descripcion}</p>
        <div className="precio-producto">${producto.precio.toLocaleString('es-CL')}</div>

        <div className="cantidad-container">
          <label>Cantidad</label>
          <ControlCantidad cantidad={cantidad} onRestar={restar} onSumar={sumar} />
        </div>

        <div className="pago-container">
          <h3>Método de pago</h3>
          <div className="metodo-pago seleccionado">
            <strong>💵 Efectivo al recibir</strong>
            <p>Realiza el pago directamente al repartidor al momento de la entrega.</p>
          </div>
        </div>

        <div className="total-container">
          <span>Total del pedido</span>
          <strong>${(producto.precio * cantidad).toLocaleString('es-CL')}</strong>
        </div>

        <button className="btn-confirmar" onClick={() => onAgregar(producto, cantidad)}>
          Agregar al carrito
        </button>
      </div>
    </section>
  );
}

export default DetalleProducto;
