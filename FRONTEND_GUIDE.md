# ElicaApp - Guía del Frontend

## Descripción General

El frontend de ElicaApp está desarrollado con React Native y Expo, proporcionando una experiencia móvil nativa para la gestión de negocios de servicios.

## Tecnologías Utilizadas

- **React Native** - Framework para desarrollo móvil
- **Expo** - Plataforma de desarrollo y deployment
- **TypeScript** - Tipado estático
- **React Navigation** - Navegación entre pantallas
- **Context API** - Manejo de estado global
- **Axios** - Cliente HTTP
- **AsyncStorage** - Persistencia local
- **React Hook Form** - Manejo de formularios

## Estructura del Proyecto

```
frontend/
├── src/
│   ├── components/          # Componentes reutilizables
│   │   └── AppNavigator.tsx # Navegador principal
│   ├── screens/            # Pantallas de la aplicación
│   │   ├── LoginScreen.tsx
│   │   ├── RegisterScreen.tsx
│   │   ├── HomeScreen.tsx
│   │   ├── BusinessesScreen.tsx
│   │   ├── ServicesScreen.tsx
│   │   ├── AppointmentsScreen.tsx
│   │   └── ProfileScreen.tsx
│   ├── services/           # Servicios de API
│   │   ├── api.ts         # Cliente HTTP base
│   │   └── auth.service.ts # Servicio de autenticación
│   ├── contexts/          # Contextos de React
│   │   └── AuthContext.tsx # Contexto de autenticación
│   ├── types/             # Tipos TypeScript
│   │   ├── auth.types.ts
│   │   ├── business.types.ts
│   │   ├── service.types.ts
│   │   └── appointment.types.ts
│   ├── constants/         # Constantes de la aplicación
│   │   ├── api.ts        # Configuración de API
│   │   ├── colors.ts     # Paleta de colores
│   │   └── sizes.ts      # Tamaños y espaciados
│   └── utils/            # Utilidades
├── App.tsx               # Componente raíz
└── package.json         # Dependencias
```

## Configuración

### Variables de Entorno

El frontend se conecta automáticamente al backend según el entorno:

```typescript
// src/constants/api.ts
export const API_CONFIG = {
  BASE_URL: __DEV__ 
    ? 'http://localhost:3000/api' 
    : 'https://your-production-api.com/api',
  TIMEOUT: 10000,
};
```

### Instalación

```bash
cd frontend
npm install
```

### Ejecución

```bash
# Desarrollo web
npm run web

# Desarrollo móvil (requiere Expo Go)
npm start

# Build para producción
npm run build
```

## Navegación

### Estructura de Navegación

La aplicación utiliza una navegación híbrida:

1. **AuthStack** - Para usuarios no autenticados
   - LoginScreen
   - RegisterScreen

2. **MainTabs** - Para usuarios autenticados
   - HomeScreen
   - BusinessesScreen
   - ServicesScreen
   - AppointmentsScreen
   - ProfileScreen

### Navegación por Roles

Cada rol de usuario tiene acceso a diferentes funcionalidades:

#### OWNER (Dueño)
- Dashboard con estadísticas
- Gestión completa de negocios
- Gestión de servicios
- Vista de todas las citas
- Perfil de usuario

#### EMPLOYEE (Empleado)
- Dashboard simplificado
- Vista de servicios del negocio
- Gestión de citas del negocio
- Perfil de usuario

#### CLIENT (Cliente)
- Dashboard con acciones de cliente
- Búsqueda de negocios
- Vista de servicios disponibles
- Gestión de sus citas
- Perfil de usuario

## Pantallas

### LoginScreen
- Formulario de inicio de sesión
- Validación de campos
- Manejo de errores
- Navegación a registro

### RegisterScreen
- Formulario de registro completo
- Selección de tipo de usuario
- Validaciones robustas
- Navegación a login

### HomeScreen
- Dashboard personalizado por rol
- Acciones rápidas contextuales
- Estadísticas básicas
- Navegación a funciones principales

### BusinessesScreen
- Lista de negocios con búsqueda
- Filtros y paginación
- Acciones por rol (crear negocio para OWNER)
- Navegación a detalles

### ServicesScreen
- Lista de servicios por negocio
- Búsqueda y filtros
- Información de precios y duración
- Acciones por rol

### AppointmentsScreen
- Vista de citas con pestañas (Hoy, Próximas, Anteriores)
- Filtros por fecha y estado
- Acciones contextuales (confirmar, cancelar)
- Creación de citas para clientes

### ProfileScreen
- Información del usuario
- Edición de perfil
- Información de cuenta
- Cerrar sesión

## Autenticación

### AuthContext

El contexto de autenticación maneja:

- Estado del usuario autenticado
- Tokens JWT (access y refresh)
- Persistencia en AsyncStorage
- Navegación automática según estado de auth

### Flujo de Autenticación

1. **Login/Register** → Guarda tokens y datos de usuario
2. **Verificación automática** → Al abrir la app
3. **Refresh automático** → Cuando el token expira
4. **Logout** → Limpia datos locales

### Persistencia

Los datos se guardan en AsyncStorage:
- `accessToken` - Token de acceso
- `refreshToken` - Token de renovación
- `user` - Datos del usuario

## Servicios de API

### ApiService

Cliente HTTP base con:
- Interceptores para tokens
- Manejo automático de refresh token
- Timeout configurable
- Manejo de errores centralizado

### AuthService

Servicio específico para autenticación:
- Login/Register
- Logout
- Obtener perfil
- Verificar autenticación
- Actualizar datos locales

## Estilos y Diseño

### Sistema de Colores

```typescript
// src/constants/colors.ts
export const COLORS = {
  primary: '#3B82F6',      // Azul principal
  secondary: '#10B981',    // Verde secundario
  success: '#10B981',      // Verde éxito
  warning: '#F59E0B',      // Amarillo advertencia
  error: '#EF4444',        // Rojo error
  // ... más colores
};
```

### Sistema de Tamaños

```typescript
// src/constants/sizes.ts
export const SIZES = {
  spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
  fontSize: { xs: 12, sm: 14, md: 16, lg: 18, xl: 20 },
  // ... más tamaños
};
```

### Componentes Reutilizables

- **Cards** - Para mostrar información
- **Badges** - Para estados y categorías
- **Buttons** - Botones con estilos consistentes
- **Inputs** - Campos de formulario
- **Loading States** - Estados de carga

## Manejo de Estado

### Estado Global (AuthContext)
- Usuario autenticado
- Estado de carga
- Funciones de autenticación

### Estado Local
- Formularios con useState
- Listas con useState
- Estados de UI con useState

## Validaciones

### Formularios
- Validación en tiempo real
- Mensajes de error claros
- Prevención de envío con datos inválidos

### API
- Validación de respuestas
- Manejo de errores de red
- Retry automático para errores temporales

## Optimizaciones

### Performance
- FlatList para listas grandes
- Lazy loading de imágenes
- Memoización de componentes pesados

### UX
- Pull-to-refresh en listas
- Loading states
- Empty states informativos
- Feedback visual para acciones

## Testing

### Estructura de Testing
```
__tests__/
├── components/
├── screens/
├── services/
└── utils/
```

### Comandos de Testing
```bash
npm test              # Ejecutar tests
npm run test:watch    # Tests en modo watch
npm run test:coverage # Tests con cobertura
```

## Deployment

### Desarrollo
```bash
npm run web          # Servidor de desarrollo web
npm start            # Servidor de desarrollo móvil
```

### Producción
```bash
npm run build        # Build para web
expo build:android   # Build para Android
expo build:ios       # Build para iOS
```

## Troubleshooting

### Problemas Comunes

1. **Error de conexión a API**
   - Verificar que el backend esté ejecutándose
   - Comprobar la URL en `src/constants/api.ts`

2. **Problemas de navegación**
   - Verificar que las pantallas estén importadas correctamente
   - Comprobar la configuración de React Navigation

3. **Errores de autenticación**
   - Limpiar AsyncStorage
   - Verificar tokens en el backend

### Logs de Debug

```bash
# Ver logs de Expo
expo logs

# Ver logs de React Native
npx react-native log-android
npx react-native log-ios
```
