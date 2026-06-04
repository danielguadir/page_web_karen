# 🌸 Página Web de Belleza - Karen

Proyecto fullstack moderno para un salón y spa de belleza. Incluye cartera de servicios, galería de trabajos, contacto directo y panel de administración.

## 🚀 Demo en Vivo

Próximamente en Vercel → [page-web-karen.vercel.app](https://page-web-karen.vercel.app)

## 📋 Stack Tecnológico

### Frontend
- **Next.js 14.2** - Framework React con SSR/SSG
- **React 18.3** - Librería UI
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Utility-first CSS
- **SASS** - Preprocesador CSS

### Backend
- **Express.js** - Servidor web
- **Node.js** - Runtime JavaScript

### Base de Datos
- **PostgreSQL** - Base de datos relacional
- **Prisma** - ORM moderno

### Autenticación
- **JWT** - Tokens seguros
- **bcryptjs** - Hash de contraseñas

## 🎯 Características

✅ Página de inicio atractiva con CTA  
✅ Catálogo de servicios dinámico  
✅ Galería de trabajos realizados  
✅ Formulario de contacto con validación  
✅ Google Maps integrado  
✅ WhatsApp integration  
✅ Panel administrativo protegido  
✅ Gestión de servicios y consultas  
✅ SEO optimizado  
✅ Mobile responsive  

## 📁 Estructura del Proyecto

```
. 
├── src/                          # Frontend (Next.js)
│   ├── app/                      # Páginas y layout
│   ├── components/               # Componentes React
│   ├── services/                 # API calls
│   └── types/                    # Tipos TypeScript
├── server/                       # Backend (Express)
│   ├── controllers/              # Lógica de negocio
│   ├── routes/                   # Definición de URLs
│   ├── services/                 # Servicios
│   └── middleware/               # Middlewares
├── prisma/                       # Base de datos
├── public/                       # Archivos estáticos
├── docs/                         # Documentación
└── design-system/                # Componentes reutilizables
```

## 🛠️ Instalación Local

### Requisitos
- Node.js 18+ 
- npm o yarn
- PostgreSQL (para desarrollo local opcionalmente)

### 1. Clonar el repositorio

```bash
git clone https://github.com/danielguadir/page_web_karen.git
cd page_web_karen
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```env
# Base de Datos (PostgreSQL - Neon)
DATABASE_URL="postgresql://user:password@host:port/db_name"

# JWT
JWT_SECRET="tu_secret_key_super_seguro_cambiar_en_produccion"

# Google Maps (opcional)
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY="your_api_key"

# Frontend URL
NEXT_PUBLIC_API_URL="http://localhost:3001"

# Email (opcional para notificaciones)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="tu_email@gmail.com"
SMTP_PASS="tu_contraseña_app"
```

### 4. Ejecutar en desarrollo

```bash
npm run dev
```

Abre [http://localhost:3001](http://localhost:3001) en tu navegador.

## 🚀 Despliegue en Vercel

### 1. Conectar GitHub a Vercel

1. Ve a [vercel.com](https://vercel.com)
2. Inicia sesión o crea cuenta
3. Click en "New Project"
4. Selecciona tu repositorio GitHub `page_web_karen`

### 2. Configurar variables de entorno

En el dashboard de Vercel:

1. Ve a **Settings** → **Environment Variables**
2. Agrega todas las variables de `.env.local`:

```
DATABASE_URL = postgresql://...
JWT_SECRET = tu_secret_key
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY = your_key (opcional)
NEXT_PUBLIC_API_URL = https://page-web-karen.vercel.app
```

### 3. Deploy automático

- Cada push a `main` se despliega automáticamente
- Vercel genera una URL preview para pull requests
- Los logs están en el dashboard de Vercel

## 📊 Endpoints API

### Públicos
- `GET /api/services` - Listar servicios
- `POST /api/inquiries` - Enviar contacto

### Protegidos (requieren JWT)
- `POST /api/auth/login` - Login
- `POST /api/services` - Crear servicio
- `PUT /api/services/:id` - Actualizar
- `DELETE /api/services/:id` - Eliminar
- `GET /api/inquiries` - Listar contactos

## 📚 Documentación Completa

- [ARQUITECTURA_PROYECTO.md](./ARQUITECTURA_PROYECTO.md) - Arquitectura detallada
- [docs/API_ENDPOINTS.md](./docs/API_ENDPOINTS.md) - Endpoints con ejemplos
- [docs/NEON_SETUP.md](./docs/NEON_SETUP.md) - Configuración de PostgreSQL

## 🔒 Seguridad

- ✅ Contraseñas hasheadas con bcryptjs
- ✅ Tokens JWT para autenticación
- ✅ Middleware de validación
- ✅ CORS configurado
- ✅ Helmet para seguridad HTTP
- ✅ Variables sensibles en .env.local (no commiteadas)

## 📱 Responsive Design

El sitio es completamente responsive:
- Mobile: 320px+
- Tablet: 768px+
- Desktop: 1024px+

## 🎨 Temas y Personalizaciones

Personaliza los colores en:
- `tailwind.config.js` - Colores Tailwind
- `src/app/globals.css` - Estilos globales
- `public/` - Imágenes y videos

## 🧪 Scripts Disponibles

```bash
npm run dev      # Desarrollo (puerto 3001 si 3000 está ocupado)
npm run build    # Build producción
npm start        # Iniciar servidor producción
npm run lint     # Verificar código
```

## 🎯 Roadmap de Mejoras

- [ ] Sistema de agendamientos online
- [ ] Integración con Stripe/Mercado Pago
- [ ] Notificaciones por email automáticas
- [ ] Panel de admin avanzado
- [ ] Analytics con Google Analytics
- [ ] PWA support
- [ ] Integración con redes sociales
- [ ] Testing automatizado

## 🤝 Contribuir

n*Para agregar cambios:*

1. Crea una rama: `git checkout -b feature/nueva-feature`
2. Commit: `git commit -m 'Agregar nueva feature'`
3. Push: `git push origin feature/nueva-feature`
4. Abre un Pull Request

## 📄 Licencia

Este proyecto es propietario de Karen. Todos los derechos reservados.

## 📧 Contacto

**Daniel Guadir**
- Email: daniel.guadir@correounivalle.edu.co / 100guadir@gmail.com
- GitHub: [@danielguadir](https://github.com/danielguadir)
- LinkedIn: [Daniel Guadir](https://linkedin.com/in/daniel-guadir)

---

**Hecho con ❤️ para Karen Beauty & Spa**
