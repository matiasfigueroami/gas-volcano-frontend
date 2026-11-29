import { Table, Button } from 'react-bootstrap';

function TablaProductos({ productos, onEditar, onEliminar }) {
  return (
    <Table striped bordered responsive>
      <thead>
        <tr>
          <th>Imagen</th>
          <th>Nombre</th>
          <th>Categoría</th>
          <th>Precio</th>
          <th>Estado</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {productos.map((producto) => (
          <tr key={producto.id}>
            <td><img src={producto.imagen} alt={producto.nombre} width="40" /></td>
            <td>{producto.nombre}</td>
            <td>{producto.categoria}</td>
            <td>${Number(producto.precio).toLocaleString('es-CL')}</td>
            <td>{producto.activo === false ? 'Inactivo' : 'Activo'}</td>
            <td className="text-nowrap">
              <Button variant="outline-primary" size="sm" className="me-2" onClick={() => onEditar(producto)}>Editar</Button>
              <Button variant="danger" size="sm" onClick={() => onEliminar(producto.id)}>Eliminar</Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}

export default TablaProductos;
