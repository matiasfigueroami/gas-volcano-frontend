import { useState } from 'react';
import { Form, Button } from 'react-bootstrap';

function FormularioContacto() {
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [consulta, setConsulta] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [errores, setErrores] = useState({});

  function enviar(e) {
    e.preventDefault();
    const nuevosErrores = {};
    if (nombre.trim() === '') nuevosErrores.nombre = 'El nombre es obligatorio';
    if (!email.includes('@')) nuevosErrores.email = 'Correo inválido';
    if (consulta === '') nuevosErrores.consulta = 'Selecciona un tipo de consulta';
    if (mensaje.trim().length < 10) nuevosErrores.mensaje = 'El mensaje debe tener al menos 10 caracteres';
    setErrores(nuevosErrores);

    if (Object.keys(nuevosErrores).length === 0) {
      alert('Mensaje enviado, te responderemos pronto');
      setNombre('');
      setEmail('');
      setConsulta('');
      setMensaje('');
    }
  }

  return (
    <Form onSubmit={enviar} noValidate>
      <Form.Group className="mb-3">
        <Form.Label>Nombre:</Form.Label>
        <Form.Control value={nombre} onChange={(e) => setNombre(e.target.value)} isInvalid={errores.nombre} />
        <Form.Control.Feedback type="invalid">{errores.nombre}</Form.Control.Feedback>
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Correo:</Form.Label>
        <Form.Control type="email" value={email} onChange={(e) => setEmail(e.target.value)} isInvalid={errores.email} />
        <Form.Control.Feedback type="invalid">{errores.email}</Form.Control.Feedback>
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Tipo de consulta:</Form.Label>
        <Form.Select value={consulta} onChange={(e) => setConsulta(e.target.value)} isInvalid={errores.consulta}>
          <option value="">Selecciona...</option>
          <option>Pedido de gas</option>
          <option>Cotización para negocio</option>
          <option>Revisión de instalación</option>
          <option>Reclamo</option>
        </Form.Select>
        <Form.Control.Feedback type="invalid">{errores.consulta}</Form.Control.Feedback>
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Mensaje:</Form.Label>
        <Form.Control as="textarea" rows={4} value={mensaje} onChange={(e) => setMensaje(e.target.value)} isInvalid={errores.mensaje} />
        <Form.Control.Feedback type="invalid">{errores.mensaje}</Form.Control.Feedback>
      </Form.Group>
      <Button type="submit" variant="success">Enviar</Button>
    </Form>
  );
}

export default FormularioContacto;
