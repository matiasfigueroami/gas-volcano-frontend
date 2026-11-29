function Footer() {
  return (
    <footer id="pie">
      <div className="footer-contenido">
        <div className="footer-columna">
          <h4>Horario</h4>
          <p>Lun a Vie: 8:00 - 20:00</p>
          <p>Sábado: 9:00 - 18:00</p>
        </div>
        <div className="footer-columna">
          <h4>Contacto</h4>
          <p>📞 +56 9 1234 5678</p>
          <p>📧 ventas@gasvolcano.cl</p>
        </div>
        <div className="footer-columna">
          <h4>Dirección</h4>
          <p>Av. Principal #123</p>
          <p>Ciudad, Chile</p>
        </div>
      </div>
      <p><small>&copy; 2026 Gas Volcano - Todos los derechos reservados</small></p>
    </footer>
  );
}

export default Footer;
