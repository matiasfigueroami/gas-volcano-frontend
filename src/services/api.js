import axios from 'axios';

// URL del backend Spring Boot. Se puede cambiar con VITE_API_URL en un archivo .env
export const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080';

const api = axios.create({ baseURL: API_URL });

// Agrega el token JWT guardado al iniciar sesión a cada petición
api.interceptors.request.use((config) => {
  const usuario = JSON.parse(localStorage.getItem('usuario') ?? 'null');
  if (usuario?.token) {
    config.headers.Authorization = `Bearer ${usuario.token}`;
  }
  return config;
});

// Si el token expiró o no es válido, se borra la sesión
api.interceptors.response.use(
  (respuesta) => respuesta,
  (error) => {
    if (error.response?.status === 401 && localStorage.getItem('usuario')) {
      localStorage.removeItem('usuario');
    }
    return Promise.reject(error);
  }
);

// Spring HATEOAS envuelve las listas en _embedded.<entidad>List
export function desenvolverLista(data, clave) {
  const lista = data?._embedded?.[clave] ?? data;
  return Array.isArray(lista) ? lista : [];
}

// Mensaje legible para mostrar al usuario cuando falla una llamada
export function mensajeError(error) {
  if (!error.response) return 'No se pudo conectar con el servidor. ¿Está corriendo el backend en ' + API_URL + '?';
  if (error.response.status === 401) return 'Tu sesión expiró o no tienes permiso. Inicia sesión nuevamente.';
  if (error.response.status === 403) return 'Tu rol no tiene permiso para hacer esta acción.';
  if (error.response.status === 404) return 'El registro no existe.';
  return 'Error del servidor (' + error.response.status + ').';
}

export default api;
