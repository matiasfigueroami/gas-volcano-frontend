import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ProductoService from '../../services/ProductosService';


const ProductoForm = () => {
    const [nombre, setNombre] = useState('');
    const [precio, setPrecio] = useState('');
    const [categoria, setCategoria] = useState('');
    const [pesoKg, setPesoKg] = useState('');
    const [tipoAccesorio, setTipoAccesorio] = useState('');
    const [descripcion, setDescripcion] = useState('');
    const [imagenUrl, setImagenUrl] = useState('');
    const [activo, setActivo] = useState(true);

    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        if (id) {
            ProductoService.getProductoById(id).then(response => {
                const data = response.data;
                setNombre(data.nombre || '');
                setPrecio(data.precio ?? '');
                setCategoria(data.categoria || '');
                setPesoKg(data.pesoKg ?? '');
                setTipoAccesorio(data.tipoAccesorio || '');
                setDescripcion(data.descripcion || '');
                setImagenUrl(data.imagenUrl || '');
                setActivo(data.activo !== undefined ? data.activo : true);
            });
        }
    }, [id]);

    const saveOrUpdateProducto = (e) => {
        e.preventDefault();

        const producto = {
            nombre,
            precio: precio !== '' ? parseInt(precio, 10) : null,
            categoria,
            pesoKg: categoria === 'Cilindro' && pesoKg !== '' ? parseFloat(pesoKg) : null,
            tipoAccesorio: categoria === 'Accesorio' ? tipoAccesorio : null,
            descripcion,
            imagenUrl,
            activo
        };

        if (id) {
            ProductoService.updateProducto(id, producto).then(() => {
                navigate('/ProductosList');
            });
        } else {
            ProductoService.createProducto(producto).then(() => {
                navigate('/ProductosList');
            });
        }
    };

    return (
        <div>
            <h2>{id ? 'Editar Producto' : 'Agregar Producto'}</h2>
            <form onSubmit={saveOrUpdateProducto}>
                <div>
                    <label>Nombre:</label>
                    <input
                        type="text"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Precio:</label>
                    <input
                        type="number"
                        value={precio}
                        onChange={(e) => setPrecio(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Categoría:</label>
                    <select
                        value={categoria}
                        onChange={(e) => setCategoria(e.target.value)}
                        required
                    >
                        <option value="">Seleccione una categoría</option>
                        <option value="Cilindro">Cilindro</option>
                        <option value="Accesorio">Accesorio</option>
                    </select>
                </div>

                {categoria === 'Cilindro' && (
                    <div>
                        <label>Peso (Kg):</label>
                        <input
                            type="number"
                            step="0.1"
                            value={pesoKg}
                            onChange={(e) => setPesoKg(e.target.value)}
                            required
                        />
                    </div>
                )}

                {categoria === 'Accesorio' && (
                    <div>
                        <label>Tipo de Accesorio:</label>
                        <input
                            type="text"
                            value={tipoAccesorio}
                            onChange={(e) => setTipoAccesorio(e.target.value)}
                            required
                        />
                    </div>
                )}

                <div>
                    <label>Descripción:</label>
                    <textarea
                        value={descripcion}
                        onChange={(e) => setDescripcion(e.target.value)}
                    />
                </div>

                <div>
                    <label>URL de Imagen:</label>
                    <input
                        type="text"
                        value={imagenUrl}
                        onChange={(e) => setImagenUrl(e.target.value)}
                    />
                </div>

                <div>
                    <label>
                        <input
                            type="checkbox"
                            checked={activo}
                            onChange={(e) => setActivo(e.target.checked)}
                        />
                        Activo
                    </label>
                </div>

                <button onClick={saveOrUpdateProducto}>
                    {id ? 'Actualizar' : 'Guardar'}
                </button>
            </form>
        </div>
    );
};

export default ProductoForm;