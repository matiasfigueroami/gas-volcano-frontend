import { useState } from 'react';
import { Alert } from 'react-bootstrap';
import Seccion from '../components/molecules/Seccion';
import FormularioProducto from '../components/organisms/FormularioProducto';
import TablaProductos from '../components/organisms/TablaProductos';
import { mensajeError } from '../services/api';

function Admin({ productos, onAgregarProducto, onEditarProducto, onEliminarProducto }) {
  const [editando, setEditando] = useState(null);
  const [aviso, setAviso] = useState(null);

  async function guardar(datos) {
    try {
      if (editando) {
        await onEditarProducto(editando.id, datos);
        setAviso({ tipo: 'success', texto: 'Producto actualizado' });
        setEditando(null);
      } else {
        await onAgregarProducto(datos);
        setAviso({ tipo: 'success', texto: 'Producto agregado' });
      }
    } catch (error) {
      // El formulario muestra este mensaje
      throw { mensaje: mensajeError(error) };
    }
  }

  async function eliminar(id) {
    if (!window.confirm('¿Eliminar este producto?')) return;
    try {
      await onEliminarProducto(id);
      if (editando?.id === id) setEditando(null);
      setAviso({ tipo: 'success', texto: 'Producto eliminado' });
    } catch (error) {
      const texto = error.response?.status === 500
        ? 'No se puede eliminar: el producto tiene ventas registradas. Puedes marcarlo como inactivo.'
        : mensajeError(error);
      setAviso({ tipo: 'danger', texto });
    }
  }

  return (
    <main id="contenido">
      <Seccion titulo="Panel de Control">
        {aviso && <Alert variant={aviso.tipo} dismissible onClose={() => setAviso(null)}>{aviso.texto}</Alert>}
        <div className="panel">
          <FormularioProducto key={editando?.id ?? 'nuevo'} productoEditando={editando} onGuardar={guardar} onCancelar={() => setEditando(null)} />
          <TablaProductos productos={productos} onEditar={setEditando} onEliminar={eliminar} />
        </div>
      </Seccion>
    </main>
  );
}

export default Admin;
