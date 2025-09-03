# 🌟 ElicaApp - Plataforma de Gestión de Negocios

**ElicaApp** es una plataforma integral y personalizable diseñada para que negocios de distintos sectores —como salones de belleza, peluquerías, restaurantes y más— puedan gestionar sus operaciones de forma eficiente y con una identidad visual única.

## 🚀 Características Principales

- ✅ **Gestión de Citas**: Sistema completo de reservas y calendario
- ✅ **Personalización Visual**: Colores, logos y temas personalizables
- ✅ **Multi-rol**: Dashboard específico para dueños, empleados y clientes
- ✅ **Notificaciones**: Sistema inteligente de recordatorios
- ✅ **Gestión de Servicios**: Catálogo completo de servicios y precios
- ✅ **Reportes**: Analytics y métricas de negocio

## 🛠️ Stack Tecnológico

### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js + TypeScript
- **Base de Datos**: PostgreSQL + Prisma ORM
- **Autenticación**: JWT + bcrypt
- **Validación**: Joi + express-validator

### Frontend
- **Framework**: React Native 0.73+
- **Lenguaje**: TypeScript
- **Navegación**: React Navigation v6
- **Estilos**: NativeWind (Tailwind CSS para RN)
- **Estado**: Zustand
- **Build**: Expo CLI + EAS Build

## 📁 Estructura del Proyecto

```
elicaap/
├── backend/          # API Express.js + TypeScript
├── frontend/         # App React Native + Expo
├── docs/            # Documentación del proyecto
└── README.md        # Este archivo
```

## 🚀 Instalación y Configuración

### Prerrequisitos
- Node.js 18+
- PostgreSQL 15+
- Expo CLI
- Git

### Backend
```bash
cd backend
npm install
cp .env.example .env
# Configurar variables de entorno
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npx expo start
```

## 📊 Funcionalidades del MVP

### 1. Sistema de Usuarios
- Registro y autenticación
- Roles: Dueño, Empleado, Cliente
- Perfiles personalizables

### 2. Gestión de Negocios
- Configuración inicial del negocio
- Personalización visual (colores, logo)
- Información de contacto y horarios

### 3. Gestión de Servicios
- Crear, editar y eliminar servicios
- Configurar precios y duración
- Categorización por tipo

### 4. Sistema de Citas
- Calendario de disponibilidad
- Reserva de citas
- Confirmación y cancelación
- Notificaciones automáticas

### 5. Dashboard por Rol
- Vista específica para cada tipo de usuario
- Métricas y estadísticas
- Acciones rápidas

## 🔒 Seguridad

- Autenticación JWT con refresh tokens
- Encriptación de contraseñas con bcrypt
- Validación de entrada en todas las APIs
- Rate limiting para prevenir abuso
- CORS configurado apropiadamente

## 📱 Características Móviles

- Diseño responsive y nativo
- Notificaciones push
- Modo offline básico
- Optimización de performance
- Accesibilidad WCAG 2.1

## 🧪 Testing

- Tests unitarios con Jest
- Tests de integración
- Tests E2E con Detox
- Cobertura de código > 80%

## 📈 Roadmap

### Fase 1: MVP (Completado)
- ✅ Funcionalidades core
- ✅ Sistema de autenticación
- ✅ Gestión básica de citas
- ✅ Personalización visual

### Fase 2: Optimización (Próximo)
- 🔄 Sistema de reportes avanzados
- 🔄 Notificaciones push
- 🔄 Integración con calendarios
- 🔄 Multi-sucursal

### Fase 3: Expansión (Futuro)
- 🌟 Sistema de pagos
- 🌟 Chat interno
- 🌟 API pública
- 🌟 Marketplace de temas

## 🤝 Contribución

Este es un proyecto de portafolio desarrollado para demostrar habilidades en desarrollo full-stack con React Native y Express.js.

## 📞 Contacto

- **Desarrollador**: [Tu Nombre]
- **Email**: [tu-email@ejemplo.com]
- **LinkedIn**: [tu-linkedin]
- **GitHub**: [tu-github]

---

© 2025 ElicaApp. Proyecto de portafolio desarrollado con ❤️
