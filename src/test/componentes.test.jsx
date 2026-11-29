import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import TarjetaProducto from '../components/molecules/TarjetaProducto';
import DetalleProducto from '../components/organisms/DetalleProducto';
import RutaPrivada from '../components/RutaPrivada';
import productos from '../data/productos';

afterEach(() => {
  cleanup();
  localStorage.clear();
});

describe('Componentes', () => {
  it('la tarjeta muestra el producto de gas y enlaza a su detalle', () => {
    // Arrange
    const producto = productos[0];
    // Act
    render(
      <MemoryRouter>
        <TarjetaProducto producto={producto} esFavorito={false} onFavorito={() => {}} />
      </MemoryRouter>
    );
    // Assert
    expect(screen.getByText('Cilindro 5kg')).toBeTruthy();
    expect(screen.getByText('Ver más').getAttribute('href')).toBe('/producto/1');
  });

  it('el total del detalle cambia al aumentar la cantidad', () => {
    // Arrange
    render(<DetalleProducto producto={productos[1]} onAgregar={() => {}} />);
    // Act
    fireEvent.click(screen.getByText('+'));
    // Assert
    expect(screen.getByText('$56.000')).toBeTruthy();
  });

  it('la ruta privada manda al login si no hay sesión', () => {
    // Arrange
    localStorage.clear();
    // Act
    render(
      <MemoryRouter initialEntries={['/admin']}>
        <Routes>
          <Route path="/admin" element={<RutaPrivada><p>Panel</p></RutaPrivada>} />
          <Route path="/login" element={<p>Login</p>} />
        </Routes>
      </MemoryRouter>
    );
    // Assert
    expect(screen.getByText('Login')).toBeTruthy();
    expect(screen.queryByText('Panel')).toBeNull();
  });

  it('la ruta privada de ADMIN no deja entrar a un usuario con rol USER', () => {
    // Arrange
    localStorage.setItem('usuario', JSON.stringify({ email: 'user@gmail.com', rol: 'USER' }));
    // Act
    render(
      <MemoryRouter initialEntries={['/admin']}>
        <Routes>
          <Route path="/admin" element={<RutaPrivada rol="ADMIN"><p>Panel</p></RutaPrivada>} />
          <Route path="/" element={<p>Inicio</p>} />
        </Routes>
      </MemoryRouter>
    );
    // Assert
    expect(screen.getByText('Inicio')).toBeTruthy();
    expect(screen.queryByText('Panel')).toBeNull();
  });
});
