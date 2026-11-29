import { useEffect, useState } from 'react';
import { Table, Button } from 'react-bootstrap';
import Seccion from '../components/molecules/Seccion';
import VentasService from '../services/VentasService';
import { mensajeError } from '../services/api';

function Perfil({ usuario, productos, favoritos }) {
  const misFavoritos = productos.filter((p) => favoritos.includes(p.id));
  const [pedidos, setPedidos] = useState([]);
  const [error, setError] = useState('');

  // GET /api/ventas/mias: los pedidos del cliente que inició sesión
  useEffect(() => {
    if (!usuario?.id) return;
    VentasService.listarMias()
      .then(setPedidos)
      .catch((e) => setError(mensajeError(e)));
  }, [usuario?.id]);

  // DELETE /api/ventas/{id}
  async function cancelar(id) {
    if (!window.confirm('¿Cancelar este pedido?')) return;
    try {
      await VentasService.eliminar(id);
      setPedidos(pedidos.filter((p) => p.id !== id));
    } catch (e) {
      setError(mensajeError(e));
    }
  }

  function nombreProducto(id) {
    return productos.find((p) => p.id === id)?.nombre ?? 'Producto #' + id;
  }

  return (
    <main id="contenido">
      <Seccion titulo="Mi Perfil">
        <p><strong>Nombre:</strong> {usuario.nombre} {usuario.apellido}</p>
        <p><strong>Email:</strong> {usuario.email}</p>
        <p><strong>RUT:</strong> {usuario.rut}{usuario.dv ? '-' + usuario.dv : ''}</p>
        <p><strong>Teléfono:</strong> {usuario.telefono}</p>
        <p><strong>Dirección:</strong> {usuario.direccion}, {usuario.comuna}</p>
      </Seccion>
      <Seccion titulo="Mis pedidos">
        {error && <p className="text-danger">{error}</p>}
        {pedidos.length === 0 && !error && <p>No tienes pedidos.</p>}
        {pedidos.length > 0 && (
          <Table striped bordered responsive>
            <thead>
              <tr><th>#</th><th>Producto</th><th>Cantidad</th><th>Total</th><th>Horario</th><th>Estado</th><th></th></tr>
            </thead>
            <tbody>
              {pedidos.map((p) => (
                <tr key={p.id}>
                  <td>{p.id}</td>
                  <td>{nombreProducto(p.productoId)}</td>
                  <td>{p.cantidad}</td>
                  <td>${Number(p.total).toLocaleString('es-CL')}</td>
                  <td>{p.horario}</td>
                  <td>{p.estado}</td>
                  <td>
                    {p.estado === 'REGISTRADO' && (
                      <Button size="sm" variant="outline-danger" onClick={() => cancelar(p.id)}>Cancelar</Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Seccion>
      <Seccion titulo="Mis favoritos">
        {misFavoritos.length === 0 && <p>No tienes favoritos.</p>}
        <ul>
          {misFavoritos.map((p) => (
            <li key={p.id}>{p.nombre}</li>
          ))}
        </ul>
      </Seccion>
    </main>
  );
}

export default Perfil;
