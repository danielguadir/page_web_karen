# 📋 Guía Paso a Paso: Despliegue en Vercel

## 🎯 Objetivo
Desplegar la página web de belleza Karen en Vercel en menos de 10 minutos.

---

## ✅ Checklist Pre-Despliegue

Antes de desplegar, asegúrate de tener:

- [ ] Cuenta en [GitHub](https://github.com) ✓ (Ya tienes el repo)
- [ ] Cuenta en [Vercel](https://vercel.com) (crear si no existe)
- [ ] Base de datos PostgreSQL en [Neon](https://neon.tech) (serverless)
- [ ] Las variables de entorno preparadas
- [ ] Commits pusheados a GitHub `main`

---

## 🚀 Paso 1: Crear Base de Datos en Neon (3 min)

### 1. Ir a Neon
1. Ve a [https://neon.tech](https://neon.tech)
2. Click en **"Sign up"** → Crear cuenta con GitHub es más rápido
3. Click en **"Create a project"**

### 2. Configuración de BD
- **Project Name**: `page_web_karen`
- **Postgres Version**: `15` o la más reciente
- Click **"Create project"**

### 3. Obtener Connection String
1. Ve a **Connection Details**
2. Selecciona **"Connection string"**
3. Copia la URL, debe verse así:
   ```
   postgresql://neon_user:password@ep-small-lake-12345.us-east-1.neon.tech/neondb
   ```
4. **Guárdala** - la necesitarás en Vercel

### 4. Ejecutar Migrations (opcional)
Si quieres precargara datos:
```bash
npx prisma db push
```

---

## 🔐 Paso 2: Preparar Variables de Entorno (2 min)

Necesitarás estas variables para Vercel:

```
DATABASE_URL = postgresql://neon_user:password@...
JWT_SECRET = generar-una-clave-aleatoria
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY = (opcional)
NEXT_PUBLIC_API_URL = https://tudominio.vercel.app
```

### 📌 Generar JWT_SECRET
Ejecuta en terminal:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Copia el resultado como `JWT_SECRET`.

---

## 🌐 Paso 3: Conectar GitHub a Vercel (2 min)

### 1. Ir a Vercel
1. Ve a [https://vercel.com](https://vercel.com)
2. Click en **"Sign Up"** → GitHub
3. Autoriza Vercel para acceder a tus repositorios

### 2. Crear Proyecto
1. Click en **"New Project"**
2. Selecciona **`page_web_karen`** en la lista
3. Click **"Import"**

### 3. Configuración Básica
- **Framework Preset**: Next.js (detectado automáticamente)
- **Root Directory**: `.` (raíz del proyecto)
- Deja todo por defecto

---

## 🔑 Paso 4: Agregar Variables de Entorno en Vercel (2 min)

### 1. En la página de importación
Antes de hacer clic en **"Deploy"**, mira la sección **"Environment Variables"**

### 2. Agregar cada variable
Haz clic en el botón **"Add"** o **"New"** para cada una:

1. **DATABASE_URL**
   - Value: `postgresql://neon_user:password@...` (de Neon)
   - Click Add

2. **JWT_SECRET**
   - Value: El token generado anteriormente
   - Click Add

3. **NEXT_PUBLIC_GOOGLE_MAPS_API_KEY** (opcional)
   - Si tienes clave de Google Maps, agrégala
   - Click Add

4. **NEXT_PUBLIC_API_URL**
   - Value: `https://[project-name].vercel.app` (lo verás después)
   - Por ahora: `https://page-web-karen.vercel.app`
   - Click Add

### 3. Deploy
Click en **"Deploy"**

⏳ Vercel empezará a construir (2-5 minutos)

---

## ✨ Paso 5: Verificar Despliegue (2 min)

### 1. Esperar a que termine
Vercel mostrará un checkmark cuando esté listo ✅

### 2. Abrir el sitio
Click en el enlace o ve a: `https://page-web-karen.vercel.app`

### 3. Validar funcionamiento
- ✅ Carga la página de inicio
- ✅ Las imágenes se cargan
- ✅ El formulario de contacto funciona
- ✅ Google Maps se ve (si lo agregaste)

---

## 🔗 Después del Deploy: Dominio Personalizado (opcional)

### 1. Comprar dominio
- Registrar en [Namecheap](https://www.namecheap.com) o [GoDaddy](https://www.godaddy.com)
- Algo como: `bellezakaren.com` o `karenbeauty.co`

### 2. Conectar a Vercel
1. En Vercel → **Settings** → **Domains**
2. Agregar tu dominio personalizado
3. Seguir instrucciones para DNS

### 3. SSL automático
Vercel activa HTTPS automáticamente con Let's Encrypt

---

## 🐛 Solución de Problemas

### ❌ Error: "Database connection failed"
**Causa**: `DATABASE_URL` incorrecta o Neon está hacia abajo
**Solución**: 
1. Verifica que copió bien la URL de Neon
2. Prueba conectar localmente: `npx prisma db push`
3. Agregravariala de nuevo en Vercel

### ❌ Error: "Cannot find module"
**Causa**: Falta instalar dependencias
**Solución**: Vercel debería hacerlo automáticamente, pero si no:
1. Ve a **Deployments** → última build → logs
2. Busca `npm install` en los logs

### ❌ Error 500 en la página
**Causa**: API no responde o JWT inválido
**Solución**:
1. Abre **Deployments** → **Logs**
2. Busca el error específico
3. Verifica `JWT_SECRET` esté configurado

### ✅ Funciona pero muy lento
**Causa**: Base de datos en región lejana
**Solución**: Crear proyecto Neon en misma región que Vercel (US East)

---

## 📊 Monitoreo Post-Deploy

### Vercel Dashboard
1. Verifica **Deployments** periódicamente
2. Mira **Analytics** para ver tráfico
3. Configura alertas para errores

### Logs en Vivo
```bash
vercel logs
```

### Rollback a versión anterior
En Vercel → **Deployments** → click en deploy anterior → **Promote to Production**

---

## 🔄 Workflow Futuro: Cambios y Updates

### Cuando quieras actualizar el sitio:

1. **Hacer cambios localmente**
   ```bash
   npm run dev  # Probar cambios
   ```

2. **Commit y Push**
   ```bash
   git add .
   git commit -m "Agregar nueva feature"
   git push origin main
   ```

3. **Vercel despliega automáticamente** ✨
   - Espera 2-5 minutos
   - El sitio se actualiza solo
   - Puedes ver el progreso en Dashboard

---

## 💡 Tips Pro

✅ **Usa branch preview**: Crea rama `git checkout -b feature/mi-feature`, Vercel genera URL temporal  
✅ **Configura email**: Activa notificaciones para deployments fallidos  
✅ **Logs en tiempo real**: `vercel logs --follow` desde tu terminal  
✅ **Inspecciona build**: `vercel build` localmente para detectar errores antes  
✅ **Caché inteligente**: Vercel cachea assets automáticamente  

---

## 🎓 Recursos Útiles

- [Documentación Vercel](https://vercel.com/docs)
- [Documentación Next.js](https://nextjs.org/docs)
- [Documentación Neon](https://neon.tech/docs)
- [Documentación Prisma](https://www.prisma.io/docs)

---

## 📞 Contacto y Soporte

Si algo sale mal:

1. **Vercel Support**: [https://vercel.com/support](https://vercel.com/support)
2. **Discord Vercel**: Comunidad muy activa
3. **Stack Overflow**: Etiqueta `next.js` y `vercel`
4. **Contacta a Daniel**: daniel.guadir@correounivalle.edu.co

---

**¡Felicidades! 🎉 Tu página web está en vivo para el mundo** 🌍
