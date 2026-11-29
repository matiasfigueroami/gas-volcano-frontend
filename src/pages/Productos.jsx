import { useState } from 'react';
import Seccion from '../components/molecules/Seccion';
import GaleriaProductos from '../components/organisms/GaleriaProductos';

function Productos({ productos, favoritos, onFavorito }) {
  const [categoria, setCategoria] = useState('Todas');

  let lista = productos;
  if (categoria !== 'Todas') {
    lista = productos.filter((p) => p.categoria === categoria);
  }

  return (
    <main id="contenido">
      <Seccion id="productos" titulo="Nuestros Productos">
        <p className="seccion-intro">Encuentra el cilindro de gas perfecto para tu hogar o negocio.</p>
        <div className="filtros">
          <button onClick={() => setCategoria('Todas')}>Todas</button>
          <button onClick={() => setCategoria('Cilindro')}>Cilindros</button>
          <button onClick={() => setCategoria('Accesorio')}>Accesorios</button>
        </div>
        <GaleriaProductos productos={lista} favoritos={favoritos} onFavorito={onFavorito} />
      </Seccion>
    </main>
  );
}

export default Productos;
