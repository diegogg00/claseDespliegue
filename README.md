# Carta de Presentación - Next.js

Una aplicación Next.js simple y profesional para mostrar una carta de presentación.

## Estructura del Proyecto

```
despliegueFront/
├── app/
│   ├── layout.js
│   ├── page.js
│   └── globals.css
├── public/
├── package.json
├── next.config.js
└── README.md
```

## Instalación

1. Navega a la carpeta del proyecto:
```bash
cd despliegueFront
```

2. Instala las dependencias:
```bash
npm install
```

## Uso

Para iniciar el servidor de desarrollo:
```bash
npm run dev
```

La aplicación se abrirá automáticamente en `http://localhost:3000`

## Construcción para Producción

Para crear una versión optimizada para producción:
```bash
npm run build
npm start
```

## Personalización

Puedes editar los datos personales en [app/page.js](app/page.js):

- **Nombre y profesión** en la sección header
- **Información de contacto** en contactInfo
- **Resumen profesional** 
- **Habilidades** en el array de skills
- **Experiencia laboral**
- **Educación**

## Características

- 📱 Diseño responsive con Next.js
- 🎨 Gradiente moderno y profesional
- ✨ Interfaz limpia y elegante
- 🎯 Fácil de personalizar
- 📦 Optimizado para producción
- ⚡ Rendimiento rápido con Next.js

## Tecnologías Utilizadas

- Next.js 14
- React 18
- CSS3
- JavaScript

## Despliegue

### Vercel (Recomendado)
```bash
npm install -g vercel
vercel
```

### Otros servidores
```bash
npm run build
npm start
```

## Licencia

Libre para usar y modificar
