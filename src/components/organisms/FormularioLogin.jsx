import { useState } from 'react';
import { Form, Button, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { mensajeError } from '../../services/api';

function FormularioLogin({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  async function enviar(e) {
    e.preventDefault();
    if (email === '' || password === '') {
      setError('Completa el email y la contraseña');
      return;
    }
    setCargando(true);
    setError('');
    try {
      const correcto = await onLogin(email, password);
      if (!correcto) {
        setError('Email o contraseña incorrectos');
      }
    } catch (err) {
      setError(mensajeError(err));
    } finally {
      setCargando(false);
    }
  }

  return (
    <Form onSubmit={enviar} className="formulario">
      {error && <Alert variant="danger">{error}</Alert>}
      <Form.Group className="mb-3">
        <Form.Label>Email:</Form.Label>
        <Form.Control type="email" placeholder="Ingrese Email..." value={email} onChange={(e) => setEmail(e.target.value)} />
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Contraseña:</Form.Label>
        <Form.Control type="password" placeholder="Ingrese una Contraseña" value={password} onChange={(e) => setPassword(e.target.value)} />
      </Form.Group>
      <Button type="submit" className="btn-confirmar" disabled={cargando}>{cargando ? 'Ingresando...' : 'Ingresar'}</Button>
      <p><Link to="/registro">¿No tienes una cuenta? Crea una cuenta</Link></p>
    </Form>
  );
}

export default FormularioLogin;
