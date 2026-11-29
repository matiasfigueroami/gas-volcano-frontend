import { Link, useNavigate } from 'react-router-dom';
import Seccion from '../components/molecules/Seccion';
import ItemCarrito from '../components/molecules/ItemCarrito';
import FormularioCheckout from '../components/organisms/FormularioCheckout';
import { calcularTotal } from '../utils/carrito';
import VentasService from '../services/VentasService';
import { mensajeError } from '../services/api';

function Carrito({ carrito, usuario, onQuitar, onVaciar }) {
  const navigate = useNavigate();

  // POST /api/ventas: una venta por cada producto del carrito
  async function confirmar(despacho) {
    if (!usuario?.id) {
      alert('Inicia sesión para confirmar tu pedido');
      navigate('/login');
      return;
    }
    try {
      await VentasService.registrarPedido(usuario, carrito, despacho);
      alert('¡Pedido registrado! Total: $' + calcularTotal(carrito).toLocaleString('es-CL'));
      onVaciar();
    } catch (error) {
      alert('No se pudo registrar el pedido. ' + mensajeError(error));
    }
  }

  if (carrito.length === 0) {
    return (
      <main id="contenido">
        <Seccion titulo="Carrito de Compras">
          <p>Tu carrito está vacío.</p>
        </Seccion>
      </main>
    );
  }

  return (
    <main id="contenido">
      <Seccion titulo="Carrito de Compras">
        <div className="carrito">
          <div>
            {carrito.map((item) => (
              <ItemCarrito key={item.id} item={item} onQuitar={onQuitar} />
            ))}
            <div className="total-container">
              <span>Total</span>
              <strong>${calcularTotal(carrito).toLocaleString('es-CL')}</strong>
            </div>
          </div>
          <div>
            {!usuario && <p><Link to="/login">Inicia sesión</Link> para confirmar tu pedido.</p>}
            <FormularioCheckout usuario={usuario} onConfirmar={confirmar} />
          </div>
        </div>
      </Seccion>
    </main>
  );
}

export default Carrito;
