export function agregarAlCarrito(carrito, producto, cantidad) {
  const existe = carrito.find((item) => item.id === producto.id);
  if (existe) {
    return carrito.map((item) =>
      item.id === producto.id ? { ...item, cantidad: item.cantidad + cantidad } : item
    );
  }
  return [...carrito, { ...producto, cantidad: cantidad }];
}

export function quitarDelCarrito(carrito, id) {
  return carrito.filter((item) => item.id !== id);
}

export function calcularTotal(carrito) {
  let total = 0;
  for (const item of carrito) {
    total = total + item.precio * item.cantidad;
  }
  return total;
}
