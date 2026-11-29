import api, { desenvolverLista } from './api';
import gas5kg from '../assets/img/gas5kg.png';
import gas11kg from '../assets/img/gas11kg.png';
import gas15kg from '../assets/img/gas15kg.png';
import gas45kg from '../assets/img/gas45kg.png';
import regulador from '../assets/img/regulador.png';
import manguera from '../assets/img/manguera.png';
import imagenGenerica from '../assets/img/producto-generico.svg';

const URL = '/api/productos';

const imagenesPorPeso = { 5: gas5kg, 11: gas11kg, 15: gas15kg, 45: gas45kg };
const imagenesPorAccesorio = { regulador, manguera };

// Elige la imagen: una URL real si viene del backend, si no la imagen local que corresponda
function elegirImagen(p) {
  if (p.imagenUrl && /^(https?:|data:|\/)/.test(p.imagenUrl)) return p.imagenUrl;
  if (p.categoria === 'Cilindro' && imagenesPorPeso[p.pesoKg]) return imagenesPorPeso[p.pesoKg];
  const accesorio = (p.tipoAccesorio ?? '').toLowerCase();
  if (imagenesPorAccesorio[accesorio]) return imagenesPorAccesorio[accesorio];
  return imagenGenerica;
}

// Convierte el producto del backend al formato que usan los componentes
export function normalizarProducto(p) {
  return {
    ...p,
    precio: Number(p.precio ?? 0),
    peso: p.categoria === 'Cilindro' && p.pesoKg != null ? `${p.pesoKg} kg` : (p.tipoAccesorio ?? ''),
    imagen: elegirImagen(p),
  };
}

// Deja solo los campos que acepta la entidad Producto del backend
export function aProductoBackend(p) {
  return {
    nombre: p.nombre,
    precio: Number(p.precio),
    categoria: p.categoria,
    pesoKg: p.categoria === 'Cilindro' && p.pesoKg !== '' && p.pesoKg != null ? Number(p.pesoKg) : null,
    tipoAccesorio: p.categoria === 'Accesorio' ? p.tipoAccesorio : null,
    descripcion: p.descripcion,
    imagenUrl: p.imagenUrl || null,
    activo: p.activo ?? true,
  };
}

class ProductoService {
  // Métodos "crudos" (devuelven la respuesta de axios)
  getAllProductos() {
    return api.get(URL);
  }
  getProductoById(id) {
    return api.get(`${URL}/${id}`);
  }
  createProducto(producto) {
    return api.post(URL, producto);
  }
  updateProducto(id, producto) {
    return api.put(`${URL}/${id}`, producto);
  }
  deleteProducto(id) {
    return api.delete(`${URL}/${id}`);
  }

  // Métodos listos para la interfaz (devuelven productos normalizados)
  async listar() {
    const { data } = await this.getAllProductos();
    return desenvolverLista(data, 'productoList').map(normalizarProducto);
  }
  async crear(producto) {
    const { data } = await this.createProducto(aProductoBackend(producto));
    return normalizarProducto(data);
  }
  async actualizar(id, producto) {
    const { data } = await this.updateProducto(id, aProductoBackend(producto));
    return normalizarProducto(data);
  }
  async eliminar(id) {
    await this.deleteProducto(id);
  }
}

export default new ProductoService();
