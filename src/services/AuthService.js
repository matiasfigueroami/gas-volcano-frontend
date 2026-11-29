import api from './api';
import ClientesService from './ClientesService';

// Inicia sesión en el backend y devuelve el usuario con su token y su rol (USER o ADMIN),
// o null si el email o la contraseña no son correctos
export async function iniciarSesion(email, password) {
  try {
    const { data } = await api.post('/auth/login', { email, password });
    localStorage.setItem('usuario', JSON.stringify({ email, token: data.token, rol: data.rol }));
    // Con el token ya guardado, se piden los datos del cliente que inició sesión
    const cliente = await ClientesService.miPerfil();
    const usuario = { ...cliente, email, token: data.token, rol: data.rol };
    localStorage.setItem('usuario', JSON.stringify(usuario));
    return usuario;
  } catch (error) {
    localStorage.removeItem('usuario');
    if (error.response?.status === 401) return null;
    throw error;
  }
}
