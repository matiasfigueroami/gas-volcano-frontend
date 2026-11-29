import { useState } from 'react';
import { Form, Button, Alert } from 'react-bootstrap';

const vacio = { nombre: '', precio: '', categoria: '', pesoKg: '', tipoAccesorio: '', descripcion: '', imagenUrl: '', activo: true };

function datosIniciales(p) {
  if (!p) return vacio;
  return {
    nombre: p.nombre ?? '',
    precio: p.precio ?? '',
    categoria: p.categoria ?? '',
    pesoKg: p.pesoKg ?? '',
    tipoAccesorio: p.tipoAccesorio ?? '',
    descripcion: p.descripcion ?? '',
    imagenUrl: p.imagenUrl ?? '',
    activo: p.activo ?? true,
  };
}

// Sirve para crear y para editar: si recibe productoEditando, parte con sus datos.
// Admin le pone una key distinta por producto para que se reinicie al cambiar.
function FormularioProducto({ productoEditando, onGuardar, onCancelar }) {
  const [datos, setDatos] = useState(() => datosIniciales(productoEditando));
  const [errores, setErrores] = useState({});
  const [errorServidor, setErrorServidor] = useState('');
  const [guardando, setGuardando] = useState(false);

  function cambiar(e) {
    const { name, value, type, checked } = e.target;
    setDatos({ ...datos, [name]: type === 'checkbox' ? checked : value });
  }

  async function enviar(e) {
    e.preventDefault();
    const nuevosErrores = {};
    if (datos.nombre.trim().length < 3) nuevosErrores.nombre = 'El nombre debe tener al menos 3 caracteres';
    if (Number(datos.precio) <= 0) nuevosErrores.precio = 'El precio debe ser mayor a 0';
    if (datos.categoria === '') nuevosErrores.categoria = 'Selecciona una categoría';
    if (datos.categoria === 'Cilindro' && !(Number(datos.pesoKg) > 0)) nuevosErrores.pesoKg = 'Indica el peso en kg (ej: 25)';
    if (datos.categoria === 'Accesorio' && datos.tipoAccesorio.trim() === '') nuevosErrores.tipoAccesorio = 'Indica el tipo de accesorio';
    if (datos.descripcion.trim().length < 10) nuevosErrores.descripcion = 'La descripción debe tener al menos 10 caracteres';
    setErrores(nuevosErrores);
    if (Object.keys(nuevosErrores).length > 0) return;

    setGuardando(true);
    setErrorServidor('');
    try {
      await onGuardar(datos);
      if (!productoEditando) setDatos(vacio);
    } catch (error) {
      setErrorServidor(error.mensaje ?? 'No se pudo guardar el producto');
    } finally {
      setGuardando(false);
    }
  }

  return (
    <Form onSubmit={enviar} noValidate className="formulario">
      <h3>{productoEditando ? 'Editar producto' : 'Agregar producto'}</h3>
      {errorServidor && <Alert variant="danger">{errorServidor}</Alert>}
      <Form.Group className="mb-3">
        <Form.Label>Nombre</Form.Label>
        <Form.Control name="nombre" value={datos.nombre} onChange={cambiar} isInvalid={errores.nombre} />
        <Form.Control.Feedback type="invalid">{errores.nombre}</Form.Control.Feedback>
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Precio</Form.Label>
        <Form.Control type="number" name="precio" value={datos.precio} onChange={cambiar} isInvalid={errores.precio} />
        <Form.Control.Feedback type="invalid">{errores.precio}</Form.Control.Feedback>
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Categoría</Form.Label>
        <Form.Select name="categoria" value={datos.categoria} onChange={cambiar} isInvalid={errores.categoria}>
          <option value="">Selecciona...</option>
          <option>Cilindro</option>
          <option>Accesorio</option>
        </Form.Select>
        <Form.Control.Feedback type="invalid">{errores.categoria}</Form.Control.Feedback>
      </Form.Group>
      {datos.categoria === 'Cilindro' && (
        <Form.Group className="mb-3">
          <Form.Label>Peso del cilindro (kg)</Form.Label>
          <Form.Control type="number" step="0.1" name="pesoKg" placeholder="Ej: 25" value={datos.pesoKg} onChange={cambiar} isInvalid={errores.pesoKg} />
          <Form.Control.Feedback type="invalid">{errores.pesoKg}</Form.Control.Feedback>
        </Form.Group>
      )}
      {datos.categoria === 'Accesorio' && (
        <Form.Group className="mb-3">
          <Form.Label>Tipo de accesorio</Form.Label>
          <Form.Control name="tipoAccesorio" placeholder="Ej: Regulador" value={datos.tipoAccesorio} onChange={cambiar} isInvalid={errores.tipoAccesorio} />
          <Form.Control.Feedback type="invalid">{errores.tipoAccesorio}</Form.Control.Feedback>
        </Form.Group>
      )}
      <Form.Group className="mb-3">
        <Form.Label>Descripción</Form.Label>
        <Form.Control as="textarea" rows={3} name="descripcion" value={datos.descripcion} onChange={cambiar} isInvalid={errores.descripcion} />
        <Form.Control.Feedback type="invalid">{errores.descripcion}</Form.Control.Feedback>
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>URL de imagen (opcional)</Form.Label>
        <Form.Control name="imagenUrl" placeholder="https://..." value={datos.imagenUrl} onChange={cambiar} />
      </Form.Group>
      <Form.Check className="mb-3" type="checkbox" name="activo" label="Activo" checked={datos.activo} onChange={cambiar} />
      <Button type="submit" variant="warning" disabled={guardando}>
        {guardando ? 'Guardando...' : productoEditando ? 'Guardar cambios' : 'Agregar producto'}
      </Button>
      {productoEditando && (
        <Button variant="secondary" className="ms-2" onClick={onCancelar} disabled={guardando}>Cancelar</Button>
      )}
    </Form>
  );
}

export default FormularioProducto;
