# ElicaApp - Sistema de Gestión de Negocios de Servicios

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactnative.dev/)
[![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge)](https://expressjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Expo](https://img.shields.io/badge/Expo-1C1E24?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev/)

## 📱 Descripción

ElicaApp es una aplicación móvil completa para la gestión de negocios de servicios, permitiendo a dueños, empleados y clientes gestionar citas, servicios y negocios de manera eficiente. Desarrollada con las mejores prácticas de desarrollo móvil y backend.

## ✨ Características Principales

### 🚀 MVP (Versión 1.0) - COMPLETADO
- ✅ **Autenticación JWT completa** con refresh tokens
- ✅ **Sistema de roles** (Dueños, Empleados, Clientes)
- ✅ **Gestión completa de negocios** (CRUD + validaciones)
- ✅ **Gestión de servicios** (CRUD + categorías)
- ✅ **Sistema de citas avanzado** (Crear, confirmar, cancelar, filtros)
- ✅ **Dashboard personalizado** por rol de usuario
- ✅ **Navegación intuitiva** con React Navigation
- ✅ **UI/UX moderna** con diseño responsive
- ✅ **Validaciones robustas** en frontend y backend
- ✅ **Manejo de errores** completo
- ✅ **Persistencia de sesión** con AsyncStorage

### 🔮 Fase 2 (Próximas versiones)
- 📱 **Notificaciones push** para recordatorios de citas
- 📊 **Reportes y analytics** de negocio
- 💳 **Sistema de pagos** integrado
- 📸 **Gestión de imágenes** para servicios
- 🌐 **Multi-idioma** (Español, Inglés)
- 📈 **Dashboard avanzado** con métricas en tiempo real

## 🏗️ Arquitectura

### Backend (Express.js + TypeScript)
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Controllers   │    │    Services     │    │   Database      │
│                 │◄──►│                 │◄──►│   (Prisma)      │
│  - Auth         │    │  - Auth         │    │                 │
│  - Business     │    │  - Business     │    │  - PostgreSQL   │
│  - Service      │    │  - Service      │    │                 │
│  - Appointment  │    │  - Appointment  │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Frontend (React Native + Expo)
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│    Screens      │    │   Services      │    │   Contexts      │
│                 │◄──►│                 │◄──►│                 │
│  - Login        │    │  - API Client   │    │  - Auth         │
│  - Register     │    │  - Auth Service │    │                 │
│  - Home         │    │                 │    │                 │
│  - Business     │    │                 │    │                 │
│  - Services     │    │                 │    │                 │
│  - Appointments │    │                 │    │                 │
│  - Profile      │    │                 │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 📁 Estructura del Proyecto

```
elicaap/
├── 📁 backend/                    # API REST con Express.js + TypeScript
│   ├── 📁 src/
│   │   ├── 📁 controllers/        # Controladores de rutas
│   │   │   ├── auth.controller.ts
│   │   │   ├── business.controller.ts
│   │   │   ├── service.controller.ts
│   │   │   └── appointment.controller.ts
│   │   ├── 📁 services/           # Lógica de negocio
│   │   │   ├── auth.service.ts
│   │   │   ├── business.service.ts
│   │   │   ├── service.service.ts
│   │   │   └── appointment.service.ts
│   │   ├── 📁 middleware/         # Middleware personalizado
│   │   │   ├── auth.middleware.ts
│   │   │   ├── validation.middleware.ts
│   │   │   ├── error.middleware.ts
│   │   │   └── notFound.middleware.ts
│   │   ├── 📁 routes/             # Definición de rutas
│   │   │   ├── auth.routes.ts
│   │   │   ├── business.routes.ts
│   │   │   ├── service.routes.ts
│   │   │   ├── appointment.routes.ts
│   │   │   └── user.routes.ts
│   │   ├── 📁 types/              # Tipos TypeScript
│   │   │   ├── auth.types.ts
│   │   │   ├── business.types.ts
│   │   │   ├── service.types.ts
│   │   │   └── appointment.types.ts
│   │   ├── 📁 utils/              # Utilidades
│   │   │   ├── jwt.util.ts
│   │   │   └── password.util.ts
│   │   ├── 📁 config/             # Configuración
│   │   │   ├── database.ts
│   │   │   └── index.ts
│   │   ├── app.ts                 # Configuración de Express
│   │   └── index.ts               # Punto de entrada
│   ├── 📁 prisma/                 # Esquema de base de datos
│   │   └── schema.prisma
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
├── 📁 frontend/                   # App móvil con React Native + Expo
│   ├── 📁 src/
│   │   ├── 📁 screens/            # Pantallas de la app
│   │   │   ├── LoginScreen.tsx
│   │   │   ├── RegisterScreen.tsx
│   │   │   ├── HomeScreen.tsx
│   │   │   ├── BusinessesScreen.tsx
│   │   │   ├── ServicesScreen.tsx
│   │   │   ├── AppointmentsScreen.tsx
│   │   │   └── ProfileScreen.tsx
│   │   ├── 📁 components/         # Componentes reutilizables
│   │   │   └── AppNavigator.tsx
│   │   ├── 📁 services/           # Servicios de API
│   │   │   ├── api.ts
│   │   │   └── auth.service.ts
│   │   ├── 📁 contexts/           # Contextos de React
│   │   │   └── AuthContext.tsx
│   │   ├── 📁 types/              # Tipos TypeScript
│   │   │   ├── auth.types.ts
│   │   │   ├── business.types.ts
│   │   │   ├── service.types.ts
│   │   │   └── appointment.types.ts
│   │   ├── 📁 constants/          # Constantes de la app
│   │   │   ├── api.ts
│   │   │   ├── colors.ts
│   │   │   └── sizes.ts
│   │   └── 📁 utils/              # Utilidades
│   ├── App.tsx
│   └── package.json
├── 📄 README.md                   # Este archivo
├── 📄 API_DOCUMENTATION.md        # Documentación completa de la API
├── 📄 FRONTEND_GUIDE.md           # Guía del frontend
├── 📄 DEPLOYMENT_GUIDE.md         # Guía de deployment
└── 📄 .gitignore
```

## 🚀 Instalación y Configuración

### Prerrequisitos
- **Node.js** 18+ 
- **PostgreSQL** 14+
- **npm** o **yarn**
- **Expo CLI** (para desarrollo móvil)

### 1. Clonar el Repositorio

```bash
git clone https://github.com/tu-usuario/elicaapp.git
cd elicaapp
```

### 2. Configurar Backend

```bash
cd backend

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Editar .env con tus configuraciones

# Configurar base de datos
npx prisma migrate dev
npx prisma generate

# Iniciar servidor de desarrollo
npm run dev
```

### 3. Configurar Frontend

```bash
cd frontend

# Instalar dependencias
npm install

# Iniciar aplicación
npm start
# o para web: npm run web
```

### 4. Variables de Entorno

#### Backend (.env)
```env
NODE_ENV=development
PORT=3000
DATABASE_URL="postgresql://usuario:password@localhost:5432/elicaapp"
JWT_SECRET="tu-super-secreto-jwt"
JWT_REFRESH_SECRET="tu-super-secreto-refresh"
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
CORS_ORIGIN=http://localhost:19006
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

## 👥 Roles de Usuario

### 🏢 Dueño (OWNER)
- ✅ Crear y gestionar múltiples negocios
- ✅ Crear y gestionar servicios
- ✅ Ver todas las citas del negocio
- ✅ Confirmar/cancelar citas
- ✅ Dashboard con estadísticas
- ✅ Gestión de empleados

### 👨‍💼 Empleado (EMPLOYEE)
- ✅ Ver servicios del negocio
- ✅ Gestionar citas del negocio
- ✅ Confirmar/cancelar citas
- ✅ Dashboard simplificado
- ✅ Acceso limitado por negocio

### 👤 Cliente (CLIENT)
- ✅ Buscar negocios y servicios
- ✅ Crear citas
- ✅ Ver sus citas programadas
- ✅ Cancelar sus citas
- ✅ Dashboard de cliente
- ✅ Historial de citas

## 🔌 API Endpoints

### 🔐 Autenticación
```
POST   /api/auth/register          # Registro de usuario
POST   /api/auth/login             # Inicio de sesión
POST   /api/auth/refresh-token     # Renovar token
GET    /api/auth/profile           # Obtener perfil
POST   /api/auth/logout            # Cerrar sesión
```

### 🏢 Negocios
```
GET    /api/businesses             # Listar negocios (con paginación)
POST   /api/businesses             # Crear negocio (solo OWNER)
GET    /api/businesses/:id         # Obtener negocio
PUT    /api/businesses/:id         # Actualizar negocio (solo OWNER)
DELETE /api/businesses/:id         # Eliminar negocio (solo OWNER)
GET    /api/businesses/my/businesses # Mis negocios (solo OWNER)
PUT    /api/businesses/:id/logo    # Actualizar logo
```

### ⚙️ Servicios
```
GET    /api/services/business/:businessId     # Servicios por negocio
POST   /api/services/business/:businessId     # Crear servicio (solo OWNER)
GET    /api/services/:id                      # Obtener servicio
PUT    /api/services/:id                      # Actualizar servicio (solo OWNER)
DELETE /api/services/:id                      # Eliminar servicio (solo OWNER)
GET    /api/services/business/:businessId/category/:category # Por categoría
GET    /api/services/business/:businessId/categories         # Categorías
```

### 📅 Citas
```
GET    /api/appointments/business/:businessId        # Citas por negocio
GET    /api/appointments/client/:clientId            # Citas por cliente
GET    /api/appointments/business/:businessId/date/:date # Citas por fecha
POST   /api/appointments/business/:businessId        # Crear cita
GET    /api/appointments/:id                         # Obtener cita
PUT    /api/appointments/:id                         # Actualizar cita
PUT    /api/appointments/:id/confirm                 # Confirmar cita
PUT    /api/appointments/:id/cancel                  # Cancelar cita
GET    /api/appointments/my/appointments             # Mis citas
```

## 🛠️ Tecnologías Utilizadas

### Backend
- **Express.js** - Framework web robusto
- **TypeScript** - Tipado estático para mayor seguridad
- **Prisma** - ORM moderno para base de datos
- **PostgreSQL** - Base de datos relacional confiable
- **JWT** - Autenticación stateless
- **bcryptjs** - Encriptación segura de contraseñas
- **express-validator** - Validación robusta de datos
- **helmet** - Seguridad HTTP
- **cors** - Configuración CORS
- **express-rate-limit** - Rate limiting para seguridad

### Frontend
- **React Native** - Framework móvil nativo
- **Expo** - Plataforma de desarrollo y deployment
- **TypeScript** - Tipado estático
- **React Navigation** - Navegación fluida
- **Context API** - Manejo de estado global
- **Axios** - Cliente HTTP con interceptores
- **AsyncStorage** - Persistencia local
- **React Hook Form** - Manejo eficiente de formularios

## 📱 Pantallas Implementadas

### ✅ Completadas
- **LoginScreen** - Autenticación con validaciones
- **RegisterScreen** - Registro completo con selección de rol
- **HomeScreen** - Dashboard personalizado por rol
- **BusinessesScreen** - Gestión de negocios con búsqueda
- **ServicesScreen** - Gestión de servicios por negocio
- **AppointmentsScreen** - Gestión de citas con filtros
- **ProfileScreen** - Perfil de usuario con edición

### 🔄 En Desarrollo
- **BusinessDetailScreen** - Detalles del negocio
- **ServiceDetailScreen** - Detalles del servicio
- **AppointmentDetailScreen** - Detalles de la cita
- **CreateBusinessScreen** - Crear nuevo negocio
- **CreateServiceScreen** - Crear nuevo servicio
- **CreateAppointmentScreen** - Crear nueva cita

## 📊 Estadísticas del Proyecto

- **Backend**: 15+ endpoints RESTful
- **Frontend**: 7 pantallas principales
- **Base de datos**: 8 entidades principales
- **Autenticación**: JWT con refresh tokens
- **Validaciones**: 20+ validaciones implementadas
- **Tipos TypeScript**: 100% tipado
- **Cobertura de tests**: En desarrollo

## 🚀 Deployment

### Opciones de Deployment

#### Backend
- **Heroku** (Recomendado para MVP)
- **Railway** (Alternativa moderna)
- **VPS** (Para mayor control)

#### Frontend
- **Expo Web** (Para web)
- **Expo Build** (Para móvil)
- **Netlify/Vercel** (Para web estático)

Ver [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) para instrucciones detalladas.

## 📚 Documentación

- **[API_DOCUMENTATION.md](API_DOCUMENTATION.md)** - Documentación completa de la API
- **[FRONTEND_GUIDE.md](FRONTEND_GUIDE.md)** - Guía del frontend
- **[DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)** - Guía de deployment

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

### Estándares de Código
- Usar TypeScript en todo el proyecto
- Seguir las convenciones de naming
- Documentar funciones complejas
- Escribir tests para nuevas funcionalidades

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 👨‍💻 Autor

**Tu Nombre**
- GitHub: [@tu-usuario](https://github.com/tu-usuario)
- LinkedIn: [Tu LinkedIn](https://linkedin.com/in/tu-perfil)
- Email: tu-email@ejemplo.com

## 🙏 Agradecimientos

- [React Native](https://reactnative.dev/) - Framework móvil
- [Expo](https://expo.dev/) - Plataforma de desarrollo
- [Express.js](https://expressjs.com/) - Framework web
- [Prisma](https://www.prisma.io/) - ORM moderno
- [PostgreSQL](https://www.postgresql.org/) - Base de datos

---

⭐ **¡Si te gusta este proyecto, no olvides darle una estrella!** ⭐