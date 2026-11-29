import { useState } from 'react';
import { Form, Button, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { validarEmail, validarRut, validarTelefono, validarPassword } from '../../utils/validaciones';

function FormularioRegistro({ onRegistrar }) {
  const [datos, setDatos] = useState({
    email: '', nombre: '', rut: '', telefono: '', direccion: '', comuna: '', vivienda: '', password: '', password2: '',
  });
  const [errores, setErrores] = useState({});
  const [errorServidor, setErrorServidor] = useState('');
  const [enviando, setEnviando] = useState(false);

  function cambiar(e) {
    setDatos({ ...datos, [e.target.name]: e.target.value });
  }

  async function enviar(e) {
    e.preventDefault();
    const nuevosErrores = {};
    if (!validarEmail(datos.email)) nuevosErrores.email = 'El email debe ser @gmail.com';
    if (datos.nombre.trim() === '') nuevosErrores.nombre = 'El nombre es obligatorio';
    if (!validarRut(datos.rut)) nuevosErrores.rut = 'RUT inválido. Ejemplo: 12.345.678-5';
    if (!validarTelefono(datos.telefono)) nuevosErrores.telefono = 'Teléfono inválido. Ejemplo: 9 1234 5678';
    if (datos.direccion.trim() === '') nuevosErrores.direccion = 'La dirección es obligatoria';
    if (datos.comuna === '') nuevosErrores.comuna = 'Selecciona tu comuna';
    if (datos.vivienda === '') nuevosErrores.vivienda = 'Selecciona el tipo de vivienda';
    if (!validarPassword(datos.password)) nuevosErrores.password = 'La contraseña debe tener al menos 4 caracteres';
    if (datos.password !== datos.password2) nuevosErrores.password2 = 'Las contraseñas no coinciden';
    setErrores(nuevosErrores);

    if (Object.keys(nuevosErrores).length === 0) {
      setEnviando(true);
      setErrorServidor('');
      try {
        await onRegistrar(datos);
      } catch (error) {
        setErrorServidor(error.mensaje ?? 'No se pudo crear la cuenta');
      } finally {
        setEnviando(false);
      }
    }
  }

  return (
    <Form onSubmit={enviar} className="formulario" noValidate>
      {errorServidor && <Alert variant="danger">{errorServidor}</Alert>}
      <Form.Group className="mb-3">
        <Form.Label>Email:</Form.Label>
        <Form.Control name="email" placeholder="Ingrese Email..." value={datos.email} onChange={cambiar} isInvalid={errores.email} />
        <Form.Control.Feedback type="invalid">{errores.email}</Form.Control.Feedback>
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Nombre completo:</Form.Label>
        <Form.Control name="nombre" placeholder="Ingrese su nombre..." value={datos.nombre} onChange={cambiar} isInvalid={errores.nombre} />
        <Form.Control.Feedback type="invalid">{errores.nombre}</Form.Control.Feedback>
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>RUT:</Form.Label>
        <Form.Control name="rut" placeholder="12.345.678-5" value={datos.rut} onChange={cambiar} isInvalid={errores.rut} />
        <Form.Control.Feedback type="invalid">{errores.rut}</Form.Control.Feedback>
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Teléfono:</Form.Label>
        <Form.Control name="telefono" placeholder="9 1234 5678" value={datos.telefono} onChange={cambiar} isInvalid={errores.telefono} />
        <Form.Control.Feedback type="invalid">{errores.telefono}</Form.Control.Feedback>
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Dirección de despacho:</Form.Label>
        <Form.Control name="direccion" placeholder="Calle, Número..." value={datos.direccion} onChange={cambiar} isInvalid={errores.direccion} />
        <Form.Control.Feedback type="invalid">{errores.direccion}</Form.Control.Feedback>
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Comuna:</Form.Label>
        <Form.Select name="comuna" value={datos.comuna} onChange={cambiar} isInvalid={errores.comuna}>
          <option value="">Selecciona...</option>
          <option>Chillán</option>
          <option>Chillán Viejo</option>
          <option>San Carlos</option>
          <option>Bulnes</option>
        </Form.Select>
        <Form.Control.Feedback type="invalid">{errores.comuna}</Form.Control.Feedback>
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Tipo de vivienda:</Form.Label>
        <Form.Select name="vivienda" value={datos.vivienda} onChange={cambiar} isInvalid={errores.vivienda}>
          <option value="">Selecciona...</option>
          <option>Casa</option>
          <option>Departamento</option>
          <option>Local comercial</option>
        </Form.Select>
        <Form.Control.Feedback type="invalid">{errores.vivienda}</Form.Control.Feedback>
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Contraseña:</Form.Label>
        <Form.Control type="password" name="password" value={datos.password} onChange={cambiar} isInvalid={errores.password} />
        <Form.Control.Feedback type="invalid">{errores.password}</Form.Control.Feedback>
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Repetir contraseña:</Form.Label>
        <Form.Control type="password" name="password2" value={datos.password2} onChange={cambiar} isInvalid={errores.password2} />
        <Form.Control.Feedback type="invalid">{errores.password2}</Form.Control.Feedback>
      </Form.Group>
      <Button type="submit" className="btn-confirmar" disabled={enviando}>{enviando ? 'Registrando...' : 'Registrarse'}</Button>
      <p><Link to="/login">¿Ya tienes una cuenta? Inicia sesión</Link></p>
    </Form>
  );
}

export default FormularioRegistro;
