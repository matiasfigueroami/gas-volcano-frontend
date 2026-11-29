import { describe, it, expect } from 'vitest';
import { validarEmail, validarRut, validarTelefono, validarPassword } from '../utils/validaciones';

describe('Validaciones', () => {
  it('acepta un email @gmail.com', () => {
    // Arrange
    const email = 'cliente@gmail.com';
    // Act
    const resultado = validarEmail(email);
    // Assert
    expect(resultado).toBe(true);
  });

  it('rechaza un email que no es @gmail.com', () => {
    // Arrange
    const email = 'cliente@hotmail.com';
    // Act
    const resultado = validarEmail(email);
    // Assert
    expect(resultado).toBe(false);
  });

  it('acepta un RUT con formato correcto', () => {
    // Arrange
    const rut = '12.345.678-5';
    // Act
    const resultado = validarRut(rut);
    // Assert
    expect(resultado).toBe(true);
  });

  it('rechaza un teléfono muy corto', () => {
    // Arrange
    const telefono = '12345';
    // Act
    const resultado = validarTelefono(telefono);
    // Assert
    expect(resultado).toBe(false);
  });

  it('rechaza una contraseña de menos de 4 caracteres', () => {
    // Arrange
    const password = 'abc';
    // Act
    const resultado = validarPassword(password);
    // Assert
    expect(resultado).toBe(false);
  });
});
