# Portafolio de Juan Arturo Ferrusca Moreno

Portafolio personal creado con React, Vite, JavaScript, CSS y Framer Motion.

## Requisitos
- Node.js 20 o superior
- Visual Studio Code

## Ejecutar localmente
1. Descomprime el ZIP.
2. Abre en Visual Studio Code la carpeta que contiene `package.json`.
3. Abre Terminal > New Terminal y ejecuta:

```bash
npm install
npm run dev
```

4. Abre la dirección local que indique Vite (normalmente http://localhost:5173).

## Compilar
```bash
npm run build
npm run preview
```

## Contenido actualizado
- Perfil profesional como egresado de Ingeniería en Sistemas Computacionales de la UPQ.
- Experiencia en QroArte desde 2020 y en el Convento de la Santa Cruz como guía de turismo.
- Sección QroArte con enlaces a TikTok Shop y Facebook Marketplace.
- Métricas visibles en las capturas compartidas: 535 vendidos en TikTok Shop; 68 seguidores y calificación 4.8/5 (29 calificaciones) en Facebook Marketplace.
- Capturas originales suministradas para ilustrar las métricas.
- Tecnologías y proyectos académicos mencionados en el CV.

## Personalización
- Edita perfil, tecnologías, proyectos y trayectoria en `src/data/portfolio.js`.
- Sustituye `public/profile-placeholder.svg` por tu fotografía.
- Los proyectos de HTML, CSS, JavaScript, Python y React funcionan como colecciones editables de prácticas; agrega enlaces y capturas de tus proyectos reales.
- El mapa de trayectoria sigue siendo ilustrativo. Para mostrar ubicaciones interactivas reales se debe integrar Google Maps Platform y configurar una clave API.
- El CV PDF que se compartió contiene datos anteriores que ya no coinciden con tu situación actual (por ejemplo, aparece como estudiante y con egreso previsto). Por eso no se incluye como descarga pública en esta versión; conviene generar una versión corregida antes de publicarla.

## Estructura
- `src/components`: componentes reutilizables.
- `src/sections`: secciones del portafolio.
- `src/data`: contenido editable.
- `src/styles`: estilos.
- `public`: imágenes y recursos estáticos.
