import logo from '../../assets/img/logo_volcan.png';
import MenuNavegacion from '../molecules/MenuNavegacion';

function Header({ usuario, cantidadCarrito, onCerrarSesion, onCambiarTema }) {
  return (
    <header id="encabezado">
      <img id="logo" src={logo} alt="Logo Gas Volcano" />
      <h1>GAS VOLCANO</h1>
      <p className="slogan">Tu gas de confianza, siempre a tu alcance</p>
      <MenuNavegacion usuario={usuario} cantidadCarrito={cantidadCarrito} onCerrarSesion={onCerrarSesion} />
      <button className="btn-tema" onClick={onCambiarTema}>Cambiar tema</button>
    </header>
  );
}

export default Header;
