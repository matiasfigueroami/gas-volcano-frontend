# Plan de Pruebas - Gas Volcano

## Objetivo
Probar las funciones principales de la página: validaciones de formularios, carrito de compras y componentes importantes (tarjeta de producto, detalle de producto y ruta privada).

## Herramientas
- Vitest
- React Testing Library
- jsdom

Para ejecutar las pruebas:
```
npm test
```

Todas las pruebas usan el patrón AAA (Arrange, Act, Assert).

## Escenarios de prueba

| N° | Qué se prueba | Archivo | Resultado esperado |
|---|---|---|---|
| 1 | Email con @gmail.com | validaciones.test.js | Es válido |
| 2 | Email con otro dominio | validaciones.test.js | No es válido |
| 3 | RUT con formato 12.345.678-5 | validaciones.test.js | Es válido |
| 4 | Teléfono muy corto | validaciones.test.js | No es válido |
| 5 | Contraseña de menos de 4 caracteres | validaciones.test.js | No es válida |
| 6 | Agregar un producto nuevo al carrito | carrito.test.js | El carrito queda con 1 producto |
| 7 | Agregar un producto que ya estaba | carrito.test.js | Se suma la cantidad |
| 8 | Quitar un producto del carrito | carrito.test.js | El carrito queda vacío |
| 9 | Calcular el total del carrito | carrito.test.js | 2 × $28.000 + $6.000 = $62.000 |
| 10 | Tarjeta de producto | componentes.test.jsx | Muestra "Cilindro 5kg" y "Ver más" lleva a /producto/1 |
| 11 | Detalle de producto | componentes.test.jsx | Al apretar "+" el total pasa a $56.000 |
| 12 | Ruta privada sin sesión | componentes.test.jsx | Redirige al login y no muestra el panel |
| 13 | Ruta de ADMIN con un usuario USER | componentes.test.jsx | Vuelve al inicio y no muestra el panel |

## Resultado
13 pruebas, todas pasan.
