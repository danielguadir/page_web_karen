# 🌸 Arquitectura - Página Web de Belleza Karen

## 📋 Descripción General

Proyecto Next.js fullstack para un salón y spa de belleza llamado **Karen**. Incluye:
- **Frontend**: Interfaz moderna con React 18 y Tailwind CSS
- **Backend**: API REST con Express.js (MVC)
- **Base de Datos**: PostgreSQL con Prisma ORM
- **Autenticación**: JWT para proteger rutas administrativas

---

## 📁 Estructura del Proyecto

```
solucionesb_gp/
├── src/                          # Frontend (Next.js App Router)
│   ├── app/
│   │   ├── page.tsx              # Página principal (HOME)
│   │   ├── layout.tsx            # Layout global
│   │   ├── globals.css           # Estilos globales
│   │   ├── contacto/             # Página de contacto
│   │   ├── servicios/            # Página de servicios
│   │   ├── portafolio/           # Galería de trabajos
│   │   ├── curiosidades/         # Blog o tips de belleza
│   │   └── design-test/          # Testing de diseño
│   │
│   ├── components/               # Componentes reutilizables
│   │   ├── Hero.tsx              # Sección hero con CTA
│   │   ├── Services.tsx          # Catálogo de servicios
│   │   ├── Gallery.tsx           # Galería de imágenes
│   │   ├── About.tsx             # Acerca de nosotros
│   │   ├── Promotions.tsx        # Ofertas especiales
│   │   ├── Contact.tsx           # Formulario de contacto
│   │   └── layout/               # Componentes de layout
│   │
│   ├── data/                     # Datos estáticos
│   ├── lib/                      # Utilidades y funciones auxiliares
│   ├── services/                 # Servicios de API (fetch requests)
│   └── types/                    # Tipos TypeScript
│
├── server/                       # Backend (Express + MVC)
│   ├── controllers/
│   │   ├── auth.controller.ts    # Lógica de autenticación
│   │   ├── service.controller.ts # Manage servicios del salón
│   │   └── inquiry.controller.ts # Manage mensajes de contacto
│   │
│   ├── services/                 # Lógica de negocio
│   │   ├── auth.service.ts       # Autenticación y JWT
│   │   ├── service.service.ts    # CRUD de servicios
│   │   └── inquiry.service.ts    # CRUD de inquiries
│   │
│   ├── routes/                   # Definición de rutas API
│   │   ├── auth.routes.ts
│   │   ├── service.routes.ts
│   │   └── inquiry.routes.ts
│   │
│   ├── middleware/
│   │   └── auth.middleware.ts    # Validar JWT
│   │
│   ├── utils/
│   │   └── auth.ts               # Funciones de autenticación
│   │
│   └── index.ts                  # Punto de entrada del servidor
│
├── prisma/
│   └── schema.prisma             # Definición de modelos de BD
│
├── public/
│   ├── images/                   # Imágenes estáticas
│   │   ├── hero/
│   │   ├── servicios/
│   │   ├── portfolio/
│   │   ├── karen/                # Fotos de la dueña/staff
│   │   └── curiosidades/
│   └── videos/                   # Videos de promoción
│
├── docs/                         # Documentación
│   ├── API_ENDPOINTS.md
│   ├── ARCHITECTURE.md
│   ├── FRONTEND.md
│   └── NEON_SETUP.md
│
├── design-system/                # Design System (Storybook)
│   ├── components/
│   │   └── UXLib/                # Componentes reutilizables
│   └── stories/                  # Historias de Storybook
│
├── package.json
├── tsconfig.json
├── next.config.mjs
├── tailwind.config.js
├── postcss.config.js
├── eslint.config.mjs
└── .env.local                    # Variables de entorno (NO COMMITEAR)
```

---

## 🔧 Stack Tecnológico

### Frontend
- **Next.js 14.2** - Framework React con SSR/SSG
- **React 18.3** - Biblioteca UI
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Utility-first CSS
- **SASS** - Preprocesador CSS avanzado

### Backend
- **Express.js** - Servidor web
- **Node.js** - Runtime JavaScript

### Base de Datos
- **PostgreSQL** - Base de datos relacional
- **Prisma** - ORM moderno y type-safe

### Autenticación & Seguridad
- **JWT (jsonwebtoken)** - Tokens de autenticación
- **bcryptjs** - Hash de contraseñas
- **Helmet** - Seguridad HTTP headers
- **CORS** - Control de acceso cross-origin

### Herramientas & Librerías
- **date-fns** - Manejo de fechas
- **react-day-picker** - Selector de fechas
- **@react-google-maps/api** - Integración de Google Maps
- **morgan** - Logger HTTP
- **@prisma/client** - Cliente Prisma

### DevOps & Desarrollo
- **Vercel** - Deployment (Frontend)
- **Neon** - PostgreSQL serverless
- **ESLint** - Linting de código
- **Autoprefixer** - Postprocesador CSS

---

## 📊 Modelos de Base de Datos (Prisma)

### User (Usuario/Admin)
```prisma
model User {
  id        String   @id @default(uuid())
  email     String   @unique
  password  String   // Hash bcrypt
  name      String?
  role      String   @default("ADMIN")
  createdAt DateTime @default(now())
}
```

### Service (Servicios del Salón)
```prisma
model Service {
  id          String   @id @default(uuid())
  title       String
  description String
  price       Decimal?
  imageUrl    String?
  active      Boolean  @default(true)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}
```

### Inquiry (Mensajes de Contacto)
```prisma
model Inquiry {
  id        String   @id @default(uuid())
  name      String
  email     String
  message   String
  read      Boolean  @default(false)
  createdAt DateTime @default(now())
}
```

---

## 🌐 Endpoints API

### Autenticación
- `POST /api/auth/register` - Registrar admin
- `POST /api/auth/login` - Login admin
- `GET /api/auth/me` - Verificar usuario actual (requiere JWT)

### Servicios
- `GET /api/services` - Listar todos los servicios (público)
- `POST /api/services` - Crear servicio (requiere JWT)
- `PUT /api/services/:id` - Actualizar servicio (requiere JWT)
- `DELETE /api/services/:id` - Eliminar servicio (requiere JWT)

### Contacto
- `POST /api/inquiries` - Enviar mensaje de contacto (público)
- `GET /api/inquiries` - Listar mensajes (requiere JWT)
- `PUT /api/inquiries/:id` - Marcar como leído (requiere JWT)

---

## 🔒 Arquitectura de Seguridad

### Middleware
1. **Helmet** - Protege headers HTTP
2. **CORS** - Solo permite origen configurado
3. **Auth Middleware** - Valida JWT en rutas protegidas

### Autenticación
- Contraseñas hashadas con **bcryptjs**
- Tokens JWT con expiración configurable
- Validación en cada request protegido

---

## 🎨 Componentes Principales (Frontend)

### Hero
Sección superior con:
- Imagen de fondo
- Título principal
- Botón CTA (Call To Action)
- Animaciones

### Services
- Grid de servicios disponibles
- Filtrado por categoría
- Precios dinámicos
- Botón "Agendar" o "Ver detalles"

### Gallery
- Galería de trabajos realizados
- Carrusel de imágenes
- Lightbox para ver en grande

### About
- Información sobre el salón
- Historia y valores
- Reviews/testimonios
- Team members

### Promotions
- Ofertas especiales
- Descuentos estacionales
- Paquetes combo

### Contact
- Formulario de contacto
- Google Maps integrado
- Información de contacto
- Horarios

---

## 🚀 Flujos Principales

### 1️⃣ Ver Servicios (Usuario)
```
Usuario → Página /servicios → Fetch GET /api/services → Mostrar listado
```

### 2️⃣ Enviar Contacto (Usuario)
```
Usuario → Formulario Contact → POST /api/inquiries → Guardar en BD → Email notificación
```

### 3️⃣ Gestionar Servicios (Admin)
```
Admin Login → Dashboard → POST/PUT/DELETE /api/services → Actualizar BD
```

---

## 📦 Scripts Disponibles

```bash
npm run dev      # Inicial servidor de desarrollo (puerto 3001)
npm run build    # Construir proyecto para producción
npm start        # Iniciar servidor producción
npm run lint     # Verificar código con ESLint
```

---

## 🌍 Variables de Entorno (.env.local)

```env
# Base de Datos
DATABASE_URL=postgresql://user:password@host:port/db_name

# JWT
JWT_SECRET=tu_secret_key_super_seguro

# Google Maps (opcional)
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_api_key

# Frontend
NEXT_PUBLIC_API_URL=http://localhost:3001

# Email (para notificaciones, opcional)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=tu_email@gmail.com
SMTP_PASS=tu_contraseña_app
```

---

## 🔄 Patrón MVC en Backend

### ¿Cómo funciona?

```
REQUEST HTTP
    ↓
ROUTES (.routes.ts)
    ↓ Apunta a:
CONTROLLER (.controller.ts)
    ↓ Valida datos y llama a:
SERVICE (.service.ts)
    ↓ Lógica de negocio + Prisma:
PRISMA (BD)
    ↓ Devuelve datos
SERVICE ↓
CONTROLLER ↓ Formatea respuesta
ROUTES ↓
RESPONSE HTTP
```

### Ejemplo: Crear Servicio

1. **Route**: `POST /api/services` → llamar controller `createService`
2. **Controller**: Validar que tengo `title`, `description`, `price`
3. **Service**: Insertar en BD con Prisma: `prisma.service.create({...})`
4. **Prisma**: Ejecutar query en PostgreSQL
5. **Response**: Retornar `{ success: true, data: service }`

---

## 🎯 Próximas Mejoras

- [ ] Integración de Stripe/Mercado Pago
- [ ] Sistema de agendamientos
- [ ] Notificaciones por email
- [ ] Panel de admin mejorado
- [ ] SEO optimizado
- [ ] PWA support
- [ ] Análisis con Google Analytics
- [ ] Integración con redes sociales

---

## 📝 Notas Importantes

- **No commitear .env.local** - Contiene datos sensibles
- **Usar Prisma migrations** para cambios en BD
- **JWT debe ser corto-plazo** - Implementar refresh tokens
- **CORS debe estar configurado** - Solo para dominio oficial
- **Validar input del usuario** - El backend SIEMPRE valida

---

## 📞 Contacto y Soporte

Para preguntas sobre la arquitectura, revisar los archivos de documentación en `/docs`:
- `API_ENDPOINTS.md` - Endpoint detallado
- `FRONTEND.md` - Información del frontend
- `NEON_SETUP.md` - Setup de base de datos
