# Gas Volcano

Página de distribución de gas hecha en React + Vite.

## Cómo ejecutar

```
npm install
npm run dev
```

Pruebas:

```
npm test
```

## Usuarios de prueba

Se crean con las migraciones Flyway V3 y V5 del backend:

| Rol | Email | Contraseña |
|---|---|---|
| ADMIN | admin@gmail.com | admin1234 |
| USER | user@gmail.com | user1234 |

Quien se registra desde `/registro` siempre queda con rol USER.

## Páginas

- `/` Inicio
- `/productos` Productos
- `/producto/:id` Detalle del producto
- `/login` Inicio de sesión (ADMIN entra al panel, USER a su perfil)
- `/registro` Registro
- `/carrito` Carrito de compras
- `/admin` Panel de control (solo rol ADMIN)
- `/perfil` Mi perfil (cualquier usuario con sesión)
- Cualquier otra ruta muestra el error 404

## Roles

- **USER:** ve el catálogo, hace pedidos, ve y cancela sus propios pedidos y ve su perfil.
- **ADMIN:** además administra productos, clientes y todas las ventas desde el panel.
- Un USER que intenta entrar a `/admin` vuelve al inicio, y si llama a la API de administración recibe 403.
