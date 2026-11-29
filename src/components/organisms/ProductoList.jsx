import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductoService from '../../services/ProductosService';

const ProductoList = () => {
    const [productos, setProductos] = useState([]);

    const cargarProductos = async () => {
        try {
            const respuesta = await ProductoService.getAllProductos();
            console.log("Datos del backend:", respuesta.data);

            // 👇 CLAVE: desenvolver Spring HATEOAS
            const lista = respuesta.data?._embedded?.productoList ?? respuesta.data;
            setProductos(Array.isArray(lista) ? lista : []);
        } catch (error) {
            console.error("Error al obtener productos:", error);
        }
    };

    useEffect(() => {
        ProductoService.getAllProductos()
            .then((respuesta) => {
                const lista = respuesta.data?._embedded?.productoList ?? respuesta.data;
                setProductos(Array.isArray(lista) ? lista : []);
            })
            .catch((error) => console.error("Error al obtener productos:", error));
    }, []);

    const deleteProducto = async (id) => {
        if (!window.confirm('¿Eliminar este producto?')) return;
        try {
            await ProductoService.deleteProducto(id);
            await cargarProductos();
        } catch (error) {
            console.error('Error deleting Producto:', error);
        }
    };

    return (
        <div>
            <h2>Lista de Productos</h2>
            <Link to="/ProductosAdd">Agregar Nuevo Producto</Link>
            <table>
                <thead>
                    <tr>
                        <th>Imagen</th>
                        <th>Nombre</th>
                        <th>Categoría</th>
                        <th>Peso (Kg)</th>
                        <th>Tipo Accesorio</th>
                        <th>Precio</th>
                        <th>Descripción</th>
                        <th>Estado</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {productos.map(producto => (
                        <tr key={producto.id}>
                            <td>
                                {producto.imagenUrl ? (
                                    <img src={producto.imagenUrl} alt={producto.nombre} width="50" />
                                ) : 'Sin imagen'}
                            </td>
                            <td>{producto.nombre}</td>
                            <td>{producto.categoria}</td>
                            <td>{producto.pesoKg != null ? `${producto.pesoKg} kg` : '-'}</td>
                            <td>{producto.tipoAccesorio || '-'}</td>
                            <td>{producto.precio != null ? `$${producto.precio}` : '-'}</td>
                            <td>{producto.descripcion || '-'}</td>
                            <td>{producto.activo ? 'Activo' : 'Inactivo'}</td>
                            <td>
                                <Link to={`/edit/${producto.id}`}>Editar</Link>
                                <button onClick={() => deleteProducto(producto.id)}>Eliminar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ProductoList;