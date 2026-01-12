# 🌳 DevTree - Frontend

<div align="center">

![Version](https://img.shields.io/badge/version-2.0.0-blue.svg)
![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-blue?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF?logo=vite)
![TailwindCSS](https://img.shields.io/badge/Tailwind-4.1.18-38B2AC?logo=tailwind-css)
![License](https://img.shields.io/badge/license-ISC-green.svg)

Aplicación frontend de DevTree - Plataforma moderna para gestionar y compartir todos tus enlaces de redes sociales en un solo lugar.

[Características](#-características) •
[Tecnologías](#-tecnologías) •
[Instalación](#-instalación) •
[Estructura](#-estructura-del-proyecto) •
[Rutas](#-rutas)

</div>

---

## 📋 Sobre el Proyecto

**DevTree Frontend v2.0.0** es la interfaz de usuario de la plataforma DevTree. Permite a los usuarios crear perfiles personalizados, organizar sus enlaces mediante drag & drop, y compartir su perfil único con el mundo.

> **Nota:** Esta es la versión 2.0.0 del proyecto. La versión 1.0.0 no está disponible públicamente.

## ✨ Características

- 🎨 **Interfaz Moderna** - Diseño limpio y responsive con TailwindCSS
- 🔐 **Autenticación Completa** - Login, registro y gestión de sesiones
- 🖱️ **Drag & Drop** - Organiza tus enlaces arrastrando y soltando
- 📱 **Diseño Responsive** - Perfecto en desktop, tablet y móvil
- ⚡ **Performance Optimizada** - Carga rápida con Vite y React
- 🔍 **Búsqueda en Tiempo Real** - Verifica disponibilidad de handles al instante
- 📸 **Upload de Imágenes** - Sube tu foto de perfil fácilmente
- 🎯 **Perfiles Públicos** - Comparte tu DevTree con una URL personalizada
- 🌐 **Preview en Vivo** - Visualiza tus cambios al instante
- 📊 **Estado de Gestión Avanzado** - React Query para caché y sincronización
- 🎭 **Componentes Interactivos** - Headless UI para accesibilidad

## 🛠️ Tecnologías

### Core
![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7.2.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)

### Styling
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-4.1.18-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

### Dependencias Principales

| Dependencia | Versión | Propósito |
|-------------|---------|-----------|
| **react** | ^18.3.1 | Librería UI |
| **react-dom** | ^18.3.1 | Renderizado de React |
| **react-router-dom** | ^7.11.0 | Enrutamiento |
| **@tanstack/react-query** | ^5.90.16 | Estado del servidor y caché |
| **axios** | ^1.13.2 | Cliente HTTP |
| **react-hook-form** | ^7.69.0 | Manejo de formularios |
| **@dnd-kit/core** | ^6.3.1 | Funcionalidad drag & drop |
| **@dnd-kit/sortable** | ^10.0.0 | Listas ordenables |
| **tailwindcss** | ^4.1.18 | Framework CSS utility-first |
| **@headlessui/react** | ^2.2.9 | Componentes UI accesibles |
| **@heroicons/react** | ^2.2.0 | Iconos |
| **react-slugify** | ^5.0.0 | Generación de slugs |
| **sonner** | ^2.0.7 | Notificaciones toast |

## 📦 Instalación

### Prerrequisitos

- Node.js >= 18.0.0
- npm o yarn
- Backend API corriendo (ver README del backend)

### Pasos de Instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/Errold146/DevTree-Front.git
cd devtree-frontend
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**

Crear un archivo `.env` en la raíz del proyecto:

```env
# API Backend URL
VITE_API_URL=http://localhost:4000

# Cloudinary (si se usa directamente desde el frontend)
VITE_CLOUDINARY_CLOUD_NAME=tu_cloud_name
```

4. **Ejecutar en desarrollo**
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

5. **Compilar para producción**
```bash
npm run build
```

Los archivos compilados estarán en la carpeta `dist/`

## 🚀 Scripts Disponibles

| Script | Descripción |
|--------|-------------|
| `npm run dev` | Inicia el servidor de desarrollo con hot-reload |
| `npm run build` | Compila TypeScript y construye para producción |
| `npm run lint` | Ejecuta ESLint para verificar el código |
| `npm run preview` | Previsualiza la build de producción localmente |

## 🗺️ Rutas

### Rutas Públicas

| Ruta | Componente | Descripción |
|------|-----------|-------------|
| `/` | `HomeView` | Página de inicio con búsqueda de handles |
| `/auth/login` | `LoginView` | Inicio de sesión |
| `/auth/register` | `RegisterView` | Registro de nuevos usuarios |
| `/:handle` | `HandleView` | Vista pública del perfil de usuario |
| `/404` | `NotFoundView` | Página no encontrada |

### Rutas Protegidas (Requieren Autenticación)

| Ruta | Componente | Descripción |
|------|-----------|-------------|
| `/admin` | `DevTreeView` | Panel principal - gestión de enlaces |
| `/admin/profile` | `ProfileView` | Edición de perfil del usuario |

## 📁 Estructura del Proyecto

```
frontend/
├── public/                  # Archivos estáticos
│   └── social/             # Iconos de redes sociales
│
├── src/
│   ├── api/                # Servicios de API
│   │   └── DevTreeAPI.ts   # Llamadas a la API del backend
│   │
│   ├── components/         # Componentes reutilizables
│   │   ├── DevTree.tsx     # Componente principal del árbol
│   │   ├── DevTreeInput.tsx # Input para agregar enlaces
│   │   ├── DevTreeLink.tsx  # Componente de enlace individual
│   │   ├── ErrorMessage.tsx # Mensajes de error
│   │   ├── HandleData.tsx   # Vista de datos del handle
│   │   ├── Header.tsx       # Cabecera de la app
│   │   ├── Logo.tsx         # Logo de la aplicación
│   │   ├── NavigationTabs.tsx # Tabs de navegación
│   │   ├── SearchForm.tsx   # Formulario de búsqueda
│   │   ├── Spinner.tsx      # Indicador de carga
│   │   └── nav/            # Componentes de navegación
│   │       ├── AdminNavigation.tsx
│   │       └── HomeNavigation.tsx
│   │
│   ├── config/             # Configuraciones
│   │   └── axios.ts        # Config de Axios
│   │
│   ├── data/               # Datos estáticos
│   │   └── social.ts       # Lista de redes sociales disponibles
│   │
│   ├── layouts/            # Layouts de página
│   │   ├── AppLayout.tsx   # Layout para rutas protegidas
│   │   └── AuthLayout.tsx  # Layout para autenticación
│   │
│   ├── types/              # Tipos de TypeScript
│   │   └── index.ts        # Definiciones de tipos
│   │
│   ├── utils/              # Utilidades
│   │   └── index.ts        # Funciones helper
│   │
│   ├── views/              # Vistas principales
│   │   ├── DevTreeView.tsx     # Vista principal del admin
│   │   ├── HandleView.tsx      # Vista pública del perfil
│   │   ├── HomeView.tsx        # Página de inicio
│   │   ├── LoginView.tsx       # Vista de login
│   │   ├── NotFoundView.tsx    # 404
│   │   ├── ProfileView.tsx     # Edición de perfil
│   │   └── RegisterView.tsx    # Vista de registro
│   │
│   ├── index.css           # Estilos globales
│   ├── main.tsx            # Punto de entrada
│   └── router.tsx          # Configuración de rutas
│
├── .env                    # Variables de entorno
├── eslint.config.js        # Config de ESLint
├── index.html              # HTML principal
├── package.json
├── tsconfig.json           # Config de TypeScript
├── vite.config.ts          # Config de Vite
└── README.md
```

## 🎨 Características de UI/UX

### Diseño Responsive
- **Mobile First**: Diseñado primero para móviles
- **Breakpoints**: sm, md, lg, xl adaptados con Tailwind
- **Grids Flexibles**: Layouts que se adaptan a cualquier pantalla

### Drag & Drop
Implementado con **@dnd-kit**:
- Reordena enlaces arrastrando y soltando
- Animaciones suaves
- Touch-friendly para dispositivos móviles
- Feedback visual durante el arrastre

### Gestión de Estado
- **React Query**: Caché automático y sincronización
- **React Hook Form**: Formularios performantes con validación
- **Optimistic Updates**: Actualizaciones instantáneas en UI

### Notificaciones
- Toast notifications con **Sonner**
- Feedback claro de acciones exitosas y errores
- Diseño no intrusivo

## 🔐 Autenticación

### Flujo de Autenticación

1. Usuario se registra o inicia sesión
2. Backend devuelve un JWT
3. Token se almacena en localStorage
4. Axios interceptor añade el token a todas las peticiones
5. Rutas protegidas verifican autenticación

### Protección de Rutas

```typescript
// AppLayout verifica autenticación
const { data, isLoading, isError } = useQuery({
  queryFn: getUser,
  queryKey: ['user'],
})

if (isError) return <Navigate to="/auth/login" />
```

## 📡 Integración con API

### Axios Configuration

```typescript
// config/axios.ts
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL
})

// Interceptor para añadir token
api.interceptors.request.use(config => {
  const token = localStorage.getItem('AUTH_TOKEN')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})
```

### React Query

```typescript
// Ejemplo de uso en componente
const { data, isLoading } = useQuery({
  queryKey: ['user'],
  queryFn: getUser,
  retry: 2,
  refetchOnWindowFocus: false
})
```

## 🎯 Funcionalidades Principales

### 1. Página de Inicio
- Búsqueda de handles disponibles
- Preview del concepto DevTree
- Información del servicio
- Call-to-action para registro

### 2. Registro y Login
- Validación en tiempo real
- Mensajes de error claros
- Verificación de handle único
- Contraseñas seguras (mínimo 8 caracteres)

### 3. Panel de Administración
- Vista previa en tiempo real
- Agregar/editar/eliminar enlaces
- Drag & drop para reordenar
- Toggle para activar/desactivar enlaces
- Edición de perfil
- Upload de imagen de perfil

### 4. Perfil Público
- URL personalizada: `devtree.com/:handle`
- Vista optimizada para compartir
- Enlaces activos clickeables
- Diseño atractivo y profesional

## 🌐 Variables de Entorno

| Variable | Descripción | Ejemplo |
|----------|-------------|---------|
| `VITE_API_URL` | URL del backend API | `http://localhost:4000` |
| `VITE_CLOUDINARY_CLOUD_NAME` | Cloud name de Cloudinary (opcional) | `mi-cloud` |

## 🚀 Deployment

### Build para Producción

```bash
npm run build
```

### Preview Local del Build

```bash
npm run preview
```

### Plataformas Recomendadas

- **Vercel** ▲ (Recomendado para React)
- **Netlify** 🌐
- **GitHub Pages** 📄
- **Railway** 🚂
- **Cloudflare Pages** ☁️

### Configuración para Vercel

Crear archivo `vercel.json`:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/" }
  ]
}
```

### Variables de Entorno en Producción

No olvides configurar en tu plataforma:
- `VITE_API_URL` con la URL de tu backend en producción

## 🎨 Personalización

### TailwindCSS

El proyecto usa **TailwindCSS v4** con el plugin de Vite. Los colores principales:

- **Cyan-400**: Color primario de la marca
- **Gray-100**: Fondo claro
- **Slate-600**: Textos principales

### Temas y Colores

Puedes personalizar los colores en `index.css`:

```css
@theme {
  --color-primary: #22d3ee;
  /* Tus colores personalizados */
}
```

## 🧪 Testing

```bash
# Linting
npm run lint

# Fix automático de lint
npm run lint -- --fix
```

## 📱 Componentes Destacados

### DevTree Component
El corazón de la aplicación - gestiona la lista de enlaces con drag & drop.

### DevTreeLink Component
Componente individual de enlace con:
- Toggle enabled/disabled
- Edición inline
- Eliminación
- Drag handle

### SearchForm Component
Búsqueda en tiempo real con:
- Debouncing
- Validación de formato
- Feedback instantáneo

## 👨‍💻 Autor

**Errold Núñes Sánchez**

## ✉️ Contacto
[![GitHub](https://img.shields.io/badge/GitHub-Errold146-181717?logo=github)](https://github.com/Errold146)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-ErroldNúñezS-0A66C2?logo=linkedin)](https://linkedin.com/in/errold-núñez-sánchez) 
[![Email](https://img.shields.io/badge/Email-ErroldNúñezS-D14836?logo=gmail)](mailto:errold222@gmail.com)

## 📄 Licencia

ISC

---

<div align="center">

**DevTree Frontend v2.0.0** - Construido con ❤️ usando React, TypeScript y TailwindCSS

[⬆ Volver arriba](#-devtree---frontend)

</div>
