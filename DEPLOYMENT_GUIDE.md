# ElicaApp - Guía de Deployment

## Descripción General

Esta guía cubre el proceso completo de deployment de ElicaApp, incluyendo el backend (Express.js) y frontend (React Native + Expo).

## Arquitectura de Deployment

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend       │    │   Database      │
│   (Expo Web)    │◄──►│   (Express.js)  │◄──►│   (PostgreSQL)  │
│                 │    │                 │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## Backend Deployment

### Opción 1: Heroku

#### 1. Preparar el Proyecto

```bash
cd backend

# Crear Procfile
echo "web: npm start" > Procfile

# Actualizar package.json
{
  "scripts": {
    "start": "node dist/index.js",
    "build": "tsc",
    "postinstall": "npm run build && npx prisma generate"
  }
}
```

#### 2. Configurar Variables de Entorno

En el dashboard de Heroku, agregar las siguientes variables:

```env
NODE_ENV=production
PORT=3000
DATABASE_URL=postgresql://user:password@host:port/database
JWT_SECRET=your-super-secret-jwt-key
JWT_REFRESH_SECRET=your-super-secret-refresh-key
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
CORS_ORIGIN=https://your-frontend-domain.com
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

#### 3. Deploy a Heroku

```bash
# Instalar Heroku CLI
npm install -g heroku

# Login a Heroku
heroku login

# Crear aplicación
heroku create elicaapp-backend

# Agregar addon de PostgreSQL
heroku addons:create heroku-postgresql:hobby-dev

# Configurar buildpacks
heroku buildpacks:set heroku/nodejs

# Deploy
git add .
git commit -m "Prepare for deployment"
git push heroku main

# Ejecutar migraciones
heroku run npx prisma migrate deploy
```

### Opción 2: Railway

#### 1. Conectar Repositorio

1. Ir a [Railway.app](https://railway.app)
2. Conectar repositorio de GitHub
3. Seleccionar el proyecto ElicaApp

#### 2. Configurar Variables

```env
NODE_ENV=production
DATABASE_URL=${{Postgres.DATABASE_URL}}
JWT_SECRET=your-super-secret-jwt-key
JWT_REFRESH_SECRET=your-super-secret-refresh-key
JWT_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
CORS_ORIGIN=https://your-frontend-domain.com
```

#### 3. Deploy Automático

Railway detectará automáticamente que es un proyecto Node.js y ejecutará el build.

### Opción 3: VPS (Ubuntu/Debian)

#### 1. Configurar Servidor

```bash
# Actualizar sistema
sudo apt update && sudo apt upgrade -y

# Instalar Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Instalar PostgreSQL
sudo apt install postgresql postgresql-contrib

# Instalar PM2
sudo npm install -g pm2

# Instalar Nginx
sudo apt install nginx
```

#### 2. Configurar Base de Datos

```bash
# Acceder a PostgreSQL
sudo -u postgres psql

# Crear base de datos y usuario
CREATE DATABASE elicaapp;
CREATE USER elicaapp_user WITH PASSWORD 'secure_password';
GRANT ALL PRIVILEGES ON DATABASE elicaapp TO elicaapp_user;
\q
```

#### 3. Deploy del Backend

```bash
# Clonar repositorio
git clone https://github.com/your-username/elicaapp.git
cd elicaapp/backend

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
# Editar .env con los valores correctos

# Build del proyecto
npm run build

# Ejecutar migraciones
npx prisma migrate deploy

# Iniciar con PM2
pm2 start dist/index.js --name "elicaapp-backend"
pm2 save
pm2 startup
```

#### 4. Configurar Nginx

```nginx
# /etc/nginx/sites-available/elicaapp
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Activar configuración
sudo ln -s /etc/nginx/sites-available/elicaapp /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

## Frontend Deployment

### Opción 1: Expo Web (Recomendado)

#### 1. Configurar Build

```bash
cd frontend

# Instalar dependencias
npm install

# Configurar app.json
{
  "expo": {
    "name": "ElicaApp",
    "slug": "elicaapp",
    "version": "1.0.0",
    "platforms": ["ios", "android", "web"],
    "web": {
      "bundler": "metro"
    }
  }
}
```

#### 2. Deploy a Expo

```bash
# Instalar Expo CLI
npm install -g @expo/cli

# Login a Expo
expo login

# Build para web
expo build:web

# Deploy
expo publish
```

#### 3. Deploy a Netlify

```bash
# Build local
expo build:web

# Deploy a Netlify
npm install -g netlify-cli
netlify deploy --prod --dir web-build
```

### Opción 2: Vercel

#### 1. Configurar vercel.json

```json
{
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "web-build"
      }
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ]
}
```

#### 2. Deploy

```bash
# Instalar Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

### Opción 3: GitHub Pages

#### 1. Configurar GitHub Actions

```yaml
# .github/workflows/deploy.yml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'
        
    - name: Install dependencies
      run: |
        cd frontend
        npm install
        
    - name: Build
      run: |
        cd frontend
        npm run build:web
        
    - name: Deploy
      uses: peaceiris/actions-gh-pages@v3
      with:
        github_token: ${{ secrets.GITHUB_TOKEN }}
        publish_dir: ./frontend/web-build
```

## Configuración de Dominio

### 1. Configurar DNS

```
A Record: @ → IP_DEL_SERVIDOR
CNAME: www → your-domain.com
CNAME: api → your-backend-domain.com
```

### 2. SSL con Let's Encrypt

```bash
# Instalar Certbot
sudo apt install certbot python3-certbot-nginx

# Obtener certificado
sudo certbot --nginx -d your-domain.com -d www.your-domain.com

# Renovación automática
sudo crontab -e
# Agregar: 0 12 * * * /usr/bin/certbot renew --quiet
```

## Monitoreo y Logs

### 1. PM2 Monitoring

```bash
# Instalar PM2 Plus
pm2 install pm2-server-monit

# Ver logs
pm2 logs elicaapp-backend

# Monitoreo en tiempo real
pm2 monit
```

### 2. Nginx Logs

```bash
# Logs de acceso
sudo tail -f /var/log/nginx/access.log

# Logs de error
sudo tail -f /var/log/nginx/error.log
```

### 3. Base de Datos

```bash
# Monitoreo de PostgreSQL
sudo -u postgres psql -c "SELECT * FROM pg_stat_activity;"

# Logs de PostgreSQL
sudo tail -f /var/log/postgresql/postgresql-*.log
```

## Backup y Recuperación

### 1. Backup de Base de Datos

```bash
# Backup diario
pg_dump -h localhost -U elicaapp_user elicaapp > backup_$(date +%Y%m%d).sql

# Restaurar backup
psql -h localhost -U elicaapp_user elicaapp < backup_20240101.sql
```

### 2. Backup de Código

```bash
# Backup del código
tar -czf elicaapp_backup_$(date +%Y%m%d).tar.gz /path/to/elicaapp

# Subir a cloud storage
aws s3 cp elicaapp_backup_20240101.tar.gz s3://your-backup-bucket/
```

## Escalabilidad

### 1. Load Balancer

```nginx
# Configuración de load balancer
upstream backend {
    server 127.0.0.1:3000;
    server 127.0.0.1:3001;
    server 127.0.0.1:3002;
}

server {
    location / {
        proxy_pass http://backend;
    }
}
```

### 2. CDN

```javascript
// Configurar CDN para assets estáticos
const CDN_URL = 'https://cdn.your-domain.com';

// En el frontend
export const API_CONFIG = {
  BASE_URL: process.env.NODE_ENV === 'production' 
    ? 'https://api.your-domain.com/api'
    : 'http://localhost:3000/api',
};
```

## Checklist de Deployment

### Pre-Deployment
- [ ] Variables de entorno configuradas
- [ ] Base de datos migrada
- [ ] Tests pasando
- [ ] Build exitoso
- [ ] SSL configurado

### Post-Deployment
- [ ] API respondiendo
- [ ] Frontend cargando
- [ ] Autenticación funcionando
- [ ] Base de datos conectada
- [ ] Logs funcionando
- [ ] Monitoreo activo

### Mantenimiento
- [ ] Backups automáticos
- [ ] Actualizaciones de seguridad
- [ ] Monitoreo de performance
- [ ] Logs de error revisados
- [ ] Certificados SSL renovados
