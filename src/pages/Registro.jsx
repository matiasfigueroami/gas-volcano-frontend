import { useNavigate } from 'react-router-dom';
import Seccion from '../components/molecules/Seccion';
import FormularioRegistro from '../components/organisms/FormularioRegistro';
import ClientesService from '../services/ClientesService';
import { mensajeError } from '../services/api';

function Registro() {
  const navigate = useNavigate();

  // POST /api/clientes (público)
  async function registrar(datos) {
    try {
      await ClientesService.registrar(datos);
    } catch (error) {
      // La base tiene email y RUT únicos: un duplicado llega como error 500
      const mensaje = error.response?.status === 500
        ? 'Ya existe una cuenta con ese email o RUT'
        : mensajeError(error);
      throw { mensaje };
    }
    alert('Cuenta creada correctamente');
    navigate('/login');
  }

  return (
    <main id="contenido">
      <Seccion titulo="Registro">
        <FormularioRegistro onRegistrar={registrar} />
      </Seccion>
    </main>
  );
}

export default Registro;
