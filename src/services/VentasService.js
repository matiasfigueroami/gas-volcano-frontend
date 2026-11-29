import api, { desenvolverLista } from './api';

const URL = '/api/ventas';

class VentasService {
  async listar() {
    const { data } = await api.get(URL);
    return desenvolverLista(data, 'ventaList');
  }
  // GET /api/ventas/mias: solo los pedidos del cliente que inició sesión
  async listarMias() {
    const { data } = await api.get(`${URL}/mias`);
    return desenvolverLista(data, 'ventaList');
  }
  async crear(venta) {
    const { data } = await api.post(URL, venta);
    return data;
  }
  async actualizar(id, venta) {
    const { data } = await api.put(`${URL}/${id}`, venta);
    return data;
  }
  async eliminar(id) {
    await api.delete(`${URL}/${id}`);
  }

  // Registra una venta por cada producto del carrito
  async registrarPedido(usuario, carrito, despacho) {
    return Promise.all(
      carrito.map((item) =>
        this.crear({
          clienteId: usuario.id,
          productoId: item.id,
          cantidad: item.cantidad,
          total: item.precio * item.cantidad,
          direccionDespacho: despacho.direccion,
          horario: despacho.horario,
          cilindroVacio: despacho.cilindroVacio,
        })
      )
    );
  }
}

export default new VentasService();
