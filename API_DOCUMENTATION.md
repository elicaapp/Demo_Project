# ElicaApp - Documentación de API

## Descripción General

ElicaApp es una aplicación móvil para la gestión de negocios de servicios, permitiendo a dueños, empleados y clientes gestionar citas, servicios y negocios de manera eficiente.

## Base URL

```
Desarrollo: http://localhost:3000/api
Producción: https://your-production-api.com/api
```

## Autenticación

La API utiliza JWT (JSON Web Tokens) para la autenticación. Incluye el token en el header `Authorization`:

```
Authorization: Bearer <access_token>
```

## Endpoints

### Autenticación

#### POST /auth/register
Registra un nuevo usuario.

**Body:**
```json
{
  "firstName": "string",
  "lastName": "string", 
  "email": "string",
  "password": "string",
  "phone": "string (opcional)",
  "role": "OWNER | EMPLOYEE | CLIENT"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Usuario registrado exitosamente",
  "data": {
    "user": {
      "id": "uuid",
      "firstName": "string",
      "lastName": "string",
      "email": "string",
      "role": "string",
      "isActive": true,
      "createdAt": "datetime",
      "updatedAt": "datetime"
    },
    "accessToken": "string",
    "refreshToken": "string"
  }
}
```

#### POST /auth/login
Inicia sesión de usuario.

**Body:**
```json
{
  "email": "string",
  "password": "string"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login exitoso",
  "data": {
    "user": { /* User object */ },
    "accessToken": "string",
    "refreshToken": "string"
  }
}
```

#### POST /auth/refresh-token
Renueva el token de acceso.

**Body:**
```json
{
  "refreshToken": "string"
}
```

#### GET /auth/profile
Obtiene el perfil del usuario autenticado.

**Headers:** `Authorization: Bearer <token>`

#### POST /auth/logout
Cierra la sesión del usuario.

**Headers:** `Authorization: Bearer <token>`

### Usuarios

#### GET /users/profile
Obtiene el perfil del usuario autenticado.

**Headers:** `Authorization: Bearer <token>`

### Negocios

#### GET /businesses
Obtiene lista de negocios con paginación.

**Query Parameters:**
- `page` (opcional): Número de página (default: 1)
- `limit` (opcional): Elementos por página (default: 10)
- `search` (opcional): Término de búsqueda

#### GET /businesses/:id
Obtiene un negocio por ID.

#### POST /businesses
Crea un nuevo negocio (solo OWNER).

**Headers:** `Authorization: Bearer <token>`

**Body:**
```json
{
  "name": "string",
  "description": "string (opcional)",
  "address": "string",
  "phone": "string",
  "email": "string",
  "website": "string (opcional)",
  "primaryColor": "string (opcional)",
  "secondaryColor": "string (opcional)"
}
```

#### PUT /businesses/:id
Actualiza un negocio (solo OWNER del negocio).

**Headers:** `Authorization: Bearer <token>`

#### DELETE /businesses/:id
Elimina un negocio (solo OWNER del negocio).

**Headers:** `Authorization: Bearer <token>`

#### GET /businesses/my/businesses
Obtiene los negocios del usuario autenticado (solo OWNER).

**Headers:** `Authorization: Bearer <token>`

#### PUT /businesses/:id/logo
Actualiza el logo del negocio.

**Headers:** `Authorization: Bearer <token>`

**Body:**
```json
{
  "logoUrl": "string"
}
```

### Servicios

#### GET /services/business/:businessId
Obtiene servicios de un negocio específico.

**Query Parameters:**
- `page`, `limit`, `search` (opcionales)

#### GET /services/:id
Obtiene un servicio por ID.

#### POST /services/business/:businessId
Crea un nuevo servicio (solo OWNER del negocio).

**Headers:** `Authorization: Bearer <token>`

**Body:**
```json
{
  "name": "string",
  "description": "string (opcional)",
  "duration": "number (minutos)",
  "price": "number",
  "category": "string (opcional)"
}
```

#### PUT /services/:id
Actualiza un servicio (solo OWNER del negocio).

**Headers:** `Authorization: Bearer <token>`

#### DELETE /services/:id
Elimina un servicio (solo OWNER del negocio).

**Headers:** `Authorization: Bearer <token>`

#### GET /services/business/:businessId/category/:category
Obtiene servicios por categoría.

#### GET /services/business/:businessId/categories
Obtiene todas las categorías de servicios de un negocio.

### Citas

#### GET /appointments/business/:businessId
Obtiene citas de un negocio específico.

**Query Parameters:**
- `page`, `limit`, `status`, `dateFrom`, `dateTo` (opcionales)

#### GET /appointments/client/:clientId
Obtiene citas de un cliente específico.

#### GET /appointments/business/:businessId/date/:date
Obtiene citas por fecha específica (formato: YYYY-MM-DD).

#### GET /appointments/my/appointments
Obtiene las citas del usuario autenticado.

**Headers:** `Authorization: Bearer <token>`

**Query Parameters:**
- `businessId` (requerido para OWNER/EMPLOYEE)

#### POST /appointments/business/:businessId
Crea una nueva cita.

**Headers:** `Authorization: Bearer <token>`

**Body:**
```json
{
  "date": "string (ISO 8601)",
  "duration": "number (minutos)",
  "notes": "string (opcional)",
  "serviceId": "uuid",
  "clientId": "uuid"
}
```

#### GET /appointments/:id
Obtiene una cita por ID.

#### PUT /appointments/:id
Actualiza una cita.

**Headers:** `Authorization: Bearer <token>`

#### PUT /appointments/:id/cancel
Cancela una cita.

**Headers:** `Authorization: Bearer <token>`

#### PUT /appointments/:id/confirm
Confirma una cita.

**Headers:** `Authorization: Bearer <token>`

## Códigos de Estado HTTP

- `200` - OK
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

## Formato de Respuesta

Todas las respuestas siguen este formato:

```json
{
  "success": boolean,
  "message": "string",
  "data": any,
  "error": "string (opcional)"
}
```

## Roles y Permisos

### OWNER (Dueño)
- Crear, editar y eliminar negocios
- Crear, editar y eliminar servicios
- Ver y gestionar todas las citas de sus negocios
- Confirmar y cancelar citas

### EMPLOYEE (Empleado)
- Ver servicios del negocio
- Ver y gestionar citas del negocio
- Confirmar y cancelar citas

### CLIENT (Cliente)
- Ver negocios y servicios
- Crear citas
- Ver sus propias citas
- Cancelar sus propias citas

## Validaciones

### Usuario
- Email: formato válido
- Password: mínimo 6 caracteres
- Nombre y apellido: requeridos

### Negocio
- Nombre: 2-100 caracteres
- Dirección: 10-200 caracteres
- Teléfono: formato válido
- Email: formato válido

### Servicio
- Nombre: 2-100 caracteres
- Duración: 15-480 minutos
- Precio: número positivo

### Cita
- Fecha: formato ISO 8601
- Duración: 15-480 minutos
- ServiceId y ClientId: UUIDs válidos

## Rate Limiting

- 100 requests por 15 minutos por IP
- Headers de respuesta incluyen información de rate limiting

## Manejo de Errores

Los errores se devuelven en el formato estándar con información detallada:

```json
{
  "success": false,
  "message": "Descripción del error",
  "error": "Detalles técnicos (opcional)"
}
```
