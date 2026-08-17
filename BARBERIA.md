# BarberShop Elite - Pagina Web de Barberia

## Estructura del Proyecto

```
BARBERIA/
├── src/
│   └── app/
│       ├── layout.tsx      ← Metadatos y estructura HTML
│       ├── page.tsx         ← PAGINA PRINCIPAL (editar aqui)
│       └── globals.css      ← Estilos y colores
├── public/                  ← Imagenes y archivos estaticos
├── package.json
├── next.config.ts
├── tsconfig.json
└── postcss.config.mjs
```

## Como Editar el Contenido

Abre el archivo `src/app/page.tsx` y busca las secciones marcadas con **"EDITAR AQUI"**:

### 1. Datos del Negocio (`NEGOCIO`)
- Nombre de la barberia
- Eslogan
- Telefono, email, direccion
- Horarios
- Links de redes sociales y WhatsApp

### 2. Servicios (`SERVICIOS`)
- Nombre del servicio
- Descripcion
- Precio
- Duracion

### 3. Equipo (`BARBEROS`)
- Nombre del barbero
- Rol / titulo
- Experiencia

### 4. Testimonios (`TESTIMONIOS`)
- Nombre del cliente
- Texto del testimonio
- Numero de estrellas (1-5)

## Colores del Tema

Definidos en `src/app/globals.css`:
- **Dorado (oro):** #c8a96e
- **Negro:** #0a0a0a
- **Gris oscuro:** #1a1a1a
- **Blanco:** #f5f5f5

## Comandos

```bash
npm run dev     # Servidor de desarrollo (localhost:3000)
npm run build   # Construir para produccion
npm run start   # Iniciar servidor de produccion
```

## Deploy en Vercel

### Opcion A: Desde GitHub (Recomendado)
1. Sube este proyecto a un repositorio en GitHub
2. Ve a vercel.com e inicia sesion
3. Click en "Add New" > "Project"
4. Importa tu repositorio de GitHub
5. Vercel detectara automaticamente que es Next.js
6. Click en "Deploy"

### Opcion B: Desde la terminal con Vercel CLI
```bash
npm i -g vercel
vercel login
vercel
```

Cada vez que hagas push a GitHub, Vercel desplegara automaticamente.
