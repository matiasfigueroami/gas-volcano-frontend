import { useState } from 'react';
import { Form, Button } from 'react-bootstrap';
import { validarTelefono } from '../../utils/validaciones';

function FormularioCheckout({ usuario, onConfirmar }) {
  const [direccion, setDireccion] = useState(usuario?.direccion ?? '');
  const [telefono, setTelefono] = useState(usuario?.telefono ?? '');
  const [enviando, setEnviando] = useState(false);
  const [horario, setHorario] = useState('');
  const [cilindroVacio, setCilindroVacio] = useState(false);
  const [errores, setErrores] = useState({});

  async function enviar(e) {
    e.preventDefault();
    const nuevosErrores = {};
    if (direccion.trim() === '') nuevosErrores.direccion = 'Ingresa la dirección de despacho';
    if (!validarTelefono(telefono)) nuevosErrores.telefono = 'Teléfono inválido. Ejemplo: 9 1234 5678';
    if (horario === '') nuevosErrores.horario = 'Selecciona un horario de entrega';
    setErrores(nuevosErrores);

    if (Object.keys(nuevosErrores).length === 0) {
      setEnviando(true);
      try {
        await onConfirmar({ direccion, telefono, horario, cilindroVacio });
      } finally {
        setEnviando(false);
      }
    }
  }

  return (
    <Form onSubmit={enviar} noValidate className="formulario">
      <h3>Datos de despacho</h3>
      <Form.Group className="mb-3">
        <Form.Label>Dirección de despacho</Form.Label>
        <Form.Control value={direccion} onChange={(e) => setDireccion(e.target.value)} isInvalid={errores.direccion} />
        <Form.Control.Feedback type="invalid">{errores.direccion}</Form.Control.Feedback>
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Teléfono</Form.Label>
        <Form.Control placeholder="9 1234 5678" value={telefono} onChange={(e) => setTelefono(e.target.value)} isInvalid={errores.telefono} />
        <Form.Control.Feedback type="invalid">{errores.telefono}</Form.Control.Feedback>
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Horario de entrega</Form.Label>
        <Form.Select value={horario} onChange={(e) => setHorario(e.target.value)} isInvalid={errores.horario}>
          <option value="">Selecciona...</option>
          <option>Mañana (9:00 - 13:00)</option>
          <option>Tarde (14:00 - 19:00)</option>
        </Form.Select>
        <Form.Control.Feedback type="invalid">{errores.horario}</Form.Control.Feedback>
      </Form.Group>
      <Form.Check className="mb-3" type="checkbox" label="Tengo cilindro vacío para entregar"
        checked={cilindroVacio} onChange={(e) => setCilindroVacio(e.target.checked)} />
      <p>Método de pago: 💵 Efectivo al recibir</p>
      <Button type="submit" className="btn-confirmar" disabled={enviando}>{enviando ? 'Enviando...' : 'Confirmar pedido'}</Button>
    </Form>
  );
}

export default FormularioCheckout;
