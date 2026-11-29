import { describe, it, expect } from 'vitest';
import { agregarAlCarrito, quitarDelCarrito, calcularTotal } from '../utils/carrito';

const cilindro = { id: 2, nombre: 'Cilindro 11kg', precio: 28000 };

describe('Carrito', () => {
  it('agrega un producto nuevo al carrito', () => {
    // Arrange
    const carrito = [];
    // Act
    const resultado = agregarAlCarrito(carrito, cilindro, 1);
    // Assert
    expect(resultado.length).toBe(1);
    expect(resultado[0].cantidad).toBe(1);
  });

  it('suma la cantidad si el producto ya estaba', () => {
    // Arrange
    const carrito = [{ ...cilindro, cantidad: 1 }];
    // Act
    const resultado = agregarAlCarrito(carrito, cilindro, 2);
    // Assert
    expect(resultado.length).toBe(1);
    expect(resultado[0].cantidad).toBe(3);
  });

  it('quita un producto del carrito', () => {
    // Arrange
    const carrito = [{ ...cilindro, cantidad: 1 }];
    // Act
    const resultado = quitarDelCarrito(carrito, 2);
    // Assert
    expect(resultado.length).toBe(0);
  });

  it('calcula el total del carrito', () => {
    // Arrange
    const carrito = [{ ...cilindro, cantidad: 2 }, { id: 6, nombre: 'Manguera', precio: 6000, cantidad: 1 }];
    // Act
    const total = calcularTotal(carrito);
    // Assert
    expect(total).toBe(62000);
  });
});
