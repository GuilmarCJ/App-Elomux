# Sistema de Registros

Aplicación frontend desarrollada con React, Vite, Tailwind CSS y Axios. Usa datos mock locales que simulan el comportamiento de una API real, sin necesidad de backend.

## Stack

- **React 18** — interfaz de usuario con componentes y hooks
- **Vite** — servidor de desarrollo y bundler
- **Tailwind CSS** — estilos utilitarios
- **Axios** — cliente HTTP preparado para conectar a una API real
- **Mocks locales** — datos en memoria que simulan endpoints REST

## Funcionalidades

1. Formulario de registro con validaciones en tiempo real
2. Tabla de registros con búsqueda y filtro por estado
3. Vista detalle al hacer clic en un registro
4. Autenticación simulada con token en memoria
5. Listado de registros con estados de carga, error y vacío
6. Creación de registros con validación de duplicados
7. Cambio de estado sin recargar la página
8. Capa de servicios que alterna entre datos locales y API real
9. Gestión de sesión con cierre automático por inactividad
10. Sistema de permisos por rol (Admin, Editor, Viewer)

## Instalación

```bash
npm install
npm run dev
```

La app corre en `http://localhost:5173`

## Usuarios de prueba

| Correo | Contraseña | Rol |
|---|---|---|
| admin@empresa.com | 123456 | Admin |
| editor@empresa.com | 123456 | Editor |
| viewer@empresa.com | 123456 | Viewer |

## Variable de entorno

```
VITE_USE_LOCAL_DATA=true   # usa mocks locales (por defecto)
VITE_USE_LOCAL_DATA=false  # conecta a la API real definida en VITE_API_URL
```