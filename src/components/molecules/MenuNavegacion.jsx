import { Link } from 'react-router-dom';

function MenuNavegacion({ usuario, cantidadCarrito, onCerrarSesion }) {
  return (
    <nav id="menu-principal">
      <ul>
        <li><Link to="/">Inicio</Link></li>
        <li><Link to="/productos">Productos</Link></li>
        <li><Link to="/carrito">Carrito ({cantidadCarrito})</Link></li>
        {usuario ? (
          <>
            <li><Link to="/perfil">Mi Perfil</Link></li>
            {usuario.rol === 'ADMIN' && <li><Link to="/admin">Panel</Link></li>}
            <li><button onClick={onCerrarSesion}>Cerrar sesión</button></li>
          </>
        ) : (
          <>
            <li><Link to="/login">Iniciar sesión</Link></li>
            <li><Link to="/registro">Registro</Link></li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default MenuNavegacion;
