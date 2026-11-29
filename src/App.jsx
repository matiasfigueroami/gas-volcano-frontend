import { useEffect, useState } from 'react';
import { Route, Routes, useNavigate } from 'react-router-dom';
import Header from './components/organisms/Header';
import Footer from './components/organisms/Footer';
import RutaPrivada from './components/RutaPrivada';
import Home from './pages/Home';
import Productos from './pages/Productos';
import Producto from './pages/Producto';
import Login from './pages/Login';
import Registro from './pages/Registro';
import Admin from './pages/Admin';
import Carrito from './pages/Carrito';
import Perfil from './pages/Perfil';
import NoEncontrada from './pages/NoEncontrada';
import productosIniciales from './data/productos';
import ProductosService from './services/ProductosService';
import { iniciarSesion } from './services/AuthService';
import { mensajeError } from './services/api';
import { agregarAlCarrito, quitarDelCarrito } from './utils/carrito';
import ProductoList from './components/organisms/ProductoList';
import ProductoForm from './components/organisms/ProductoForm';

function App() {
  const navigate = useNavigate();
  const [productos, setProductos] = useState(productosIniciales);
  const [carrito, setCarrito] = useState([]);
  const [favoritos, setFavoritos] = useState([]);
  const [temaOscuro, setTemaOscuro] = useState(false);
  const [usuario, setUsuario] = useState(JSON.parse(localStorage.getItem('usuario')));

  // Carga el catálogo desde el backend (si falla, quedan los productos locales)
  useEffect(() => {
    ProductosService.listar()
      .then(setProductos)
      .catch((error) => console.warn('No se pudo cargar el catálogo del backend:', mensajeError(error)));
  }, []);

  // Carrito
  function agregar(producto, cantidad) {
    setCarrito(agregarAlCarrito(carrito, producto, cantidad));
    alert(producto.nombre + ' agregado al carrito');
  }

  function quitar(id) {
    setCarrito(quitarDelCarrito(carrito, id));
  }

  // Favoritos
  function cambiarFavorito(id) {
    if (favoritos.includes(id)) {
      setFavoritos(favoritos.filter((f) => f !== id));
    } else {
      setFavoritos([...favoritos, id]);
    }
  }

  // Panel de control: CRUD de productos contra el backend
  async function agregarProducto(nuevo) {
    const creado = await ProductosService.crear(nuevo);
    setProductos((actuales) => [...actuales, creado]);
  }

  async function editarProducto(id, cambios) {
    const actualizado = await ProductosService.actualizar(id, cambios);
    setProductos((actuales) => actuales.map((p) => (p.id === id ? actualizado : p)));
  }

  async function eliminarProducto(id) {
    await ProductosService.eliminar(id);
    setProductos((actuales) => actuales.filter((p) => p.id !== id));
  }

  // Sesion (POST /auth/login devuelve un token JWT)
  async function login(email, password) {
    const encontrado = await iniciarSesion(email, password);
    if (encontrado) {
      setUsuario(encontrado);
      return true;
    }
    return false;
  }

  function cerrarSesion() {
    localStorage.removeItem('usuario');
    setUsuario(null);
    navigate('/login');
  }

  let cantidadCarrito = 0;
  carrito.forEach((item) => (cantidadCarrito += item.cantidad));

  return (
    <div className={temaOscuro ? 'app oscuro' : 'app'}>
      <Header
        usuario={usuario}
        cantidadCarrito={cantidadCarrito}
        onCerrarSesion={cerrarSesion}
        onCambiarTema={() => setTemaOscuro(!temaOscuro)}
      />
      <Routes>
        <Route path="/" element={<Home productos={productos} favoritos={favoritos} onFavorito={cambiarFavorito} />} />
        <Route path="/productos" element={<Productos productos={productos} favoritos={favoritos} onFavorito={cambiarFavorito} />} />
        <Route path="/producto/:id" element={<Producto productos={productos} onAgregar={agregar} />} />
        <Route path="/login" element={<Login onLogin={login} />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/carrito" element={<Carrito carrito={carrito} usuario={usuario} onQuitar={quitar} onVaciar={() => setCarrito([])} />} />
        <Route path="/admin" element={
          <RutaPrivada rol="ADMIN">
            <Admin
              productos={productos}
              onAgregarProducto={agregarProducto}
              onEditarProducto={editarProducto}
              onEliminarProducto={eliminarProducto}
            />
          </RutaPrivada>
        } />
        <Route path="/perfil" element={
          <RutaPrivada>
            <Perfil usuario={usuario} productos={productos} favoritos={favoritos} />
          </RutaPrivada>
        } />
        <Route path="/ProductosList" element={<RutaPrivada rol="ADMIN"><ProductoList /></RutaPrivada>} />
        <Route path="/ProductosAdd" element={<RutaPrivada rol="ADMIN"><ProductoForm /></RutaPrivada>} />
        <Route path="/edit/:id" element={<RutaPrivada rol="ADMIN"><ProductoForm /></RutaPrivada>} />
        <Route path="*" element={<NoEncontrada />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
