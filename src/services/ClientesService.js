import api, { desenvolverLista } from './api';

const URL = '/api/clientes';

// "12.345.678-5" -> { rut: "12345678", dv: "5" }
export function separarRut(rutCompleto) {
  const limpio = rutCompleto.replaceAll('.', '').trim();
  const [rut, dv = ''] = limpio.split('-');
  return { rut, dv: dv.toUpperCase() };
}

// Convierte los datos del formulario de registro al formato de la entidad Cliente
export function aClienteBackend(datos) {
  const partes = datos.nombre.trim().split(/\s+/);
  const nombre = partes.shift();
  const apellido = partes.join(' ') || '-';
  return {
    email: datos.email,
    password: datos.password,
    nombre,
    apellido,
    ...separarRut(datos.rut),
    telefono: datos.telefono.replaceAll(' ', ''),
    direccion: datos.direccion,
    comuna: datos.comuna,
    tipoVivienda: datos.vivienda,
  };
}

class ClientesService {
  async listar() {
    const { data } = await api.get(URL);
    return desenvolverLista(data, 'clienteList');
  }
  async buscarPorId(id) {
    const { data } = await api.get(`${URL}/${id}`);
    return data;
  }
  // GET /api/clientes/me: los datos del cliente dueño del token (sirve para USER y ADMIN)
  async miPerfil() {
    const { data } = await api.get(`${URL}/me`);
    return data;
  }
  async registrar(datosFormulario) {
    const { data } = await api.post(URL, aClienteBackend(datosFormulario));
    return data;
  }
  async actualizar(id, cliente) {
    const { data } = await api.put(`${URL}/${id}`, cliente);
    return data;
  }
  async eliminar(id) {
    await api.delete(`${URL}/${id}`);
  }
}

export default new ClientesService();
