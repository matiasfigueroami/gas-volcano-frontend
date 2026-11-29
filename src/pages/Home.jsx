import Seccion from '../components/molecules/Seccion';
import GaleriaProductos from '../components/organisms/GaleriaProductos';
import FormularioContacto from '../components/organisms/FormularioContacto';
import video from '../assets/video/video.mp4';

function Home({ productos, favoritos, onFavorito }) {
  return (
    <main id="contenido">
      <Seccion id="inicio" titulo="Bienvenidos a Gas El Volcán">
        <p>Somos una empresa familiar con más de 25 años de experiencia en la distribución de gas licuado en Chillán y comunas aledañas. Nuestro compromiso es brindar energía confiable, rápida y segura para tu hogar o negocio.</p>
        <p>Contamos con una flota de camiones de reparto lista para garantizar que tu pedido llegue en el menor tiempo posible.</p>
        <h3>Conoce nuestro servicio en acción</h3>
        <video controls width="100%" src={video}></video>
      </Seccion>

      <Seccion id="catalogo" titulo="Nuestro Catálogo">
        <GaleriaProductos productos={productos.slice(0, 3)} favoritos={favoritos} onFavorito={onFavorito} />
      </Seccion>

      <Seccion id="contacto" titulo="Contacto directo">
        <p>Si tienes dudas o comentarios, puedes escribirnos:</p>
        <FormularioContacto />
      </Seccion>
    </main>
  );
}

export default Home;
