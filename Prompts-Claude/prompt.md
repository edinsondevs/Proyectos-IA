# OBJETIVO
Crear una landing page para barbería masculina en Argentina. 
Público objetivo: 16-55 años. Debe ser atractiva, profesional, 
con SEO optimizado y conversión a WhatsApp.

# REQUISITOS TÉCNICOS

## Stack
- React 18+ con Next js
- TypeScript estricto
- Tailwind CSS para estilos
- Librería de iconos: lucide-react o heroicons
- Optimización de imágenes: soporte WebP con fallback

## Estructura de secciones (orden)
1. Hero con CTA principal
2. Sobre nosotros
3. Servicios
4. Testimonios/Opiniones
5. Ubicación (mapa embebido)
6. Footer con redes sociales

## Componentes requeridos

### 1. Hero Section
- Fondo: imagen de barbería o patrón sutil
- Headline: "Tu estilo, nuestra pasión" (o similar, con impacto)
- Subheadline: breve descripción del servicio
- CTA principal: botón a WhatsApp con mensaje pre-cargado
- Diseño responsive: versión móvil optimizada

### 2. Sobre Nosotros
- Texto breve (2-3 párrafos) sobre filosofía y experiencia
- Imagen del local o equipo
- Sin exageraciones marketineras

### 3. Servicios
- Cards con ícono, nombre y descripción breve
- Servicios: "Corte de cabello", "Corte de barba", "Afeitado clásico", 
  "Coloración", "Tratamiento capilar" (ajustar según realidad)
- NO incluir precios (esto debe actualizarse manualmente después)

### 4. Testimonios
- Componente con 3-4 reseñas falsas pero realistas
- Formato: nombre, comentario corto, 5 estrellas
- Opcional: slider/carousel si hay más de 3

### 5. Ubicación
- Google Maps embebido (usar iframe)
- Dirección completa visible
- Horarios de atención
- Botón secundario a WhatsApp

### 6. Footer
- Enlaces a redes sociales (Instagram, Facebook)
- Derechos reservados con año dinámico
- Link a WhatsApp (sticky bottom en móvil)

## Funcionalidad WhatsApp
- URL: `https://wa.me/549[CODIGO_AREA][NUMERO]?text=Hola%2C%20quisiera%20consultar%20por%20un%20turno`
- El número debe dejarse como variable configurable (ej: en un archivo 
  `config.ts` o `.env.local`)
- Botón sticky en móvil (fixed bottom-right)
- Ícono de WhatsApp verde oficial

## SEO y Performance

### Meta Tags (en index.html o componente Head)
```html
<title>Barbería [NOMBRE] - Cortes de cabello y barba para caballeros | [CIUDAD]</title>
<meta name="description" content="Barbería profesional en [CIUDAD], Argentina. 
Cortes de cabello modernos y clásicos, arreglo de barba. Atención personalizada.">
<meta name="keywords" content="barbería [ciudad], corte de pelo hombre [ciudad], 
barbero profesional, afeitado clásico">
```

### Performance
- Lazy loading para imágenes
- Code splitting por rutas
- Lighthouse score target: >90 en móvil
- Imágenes optimizadas: <200KB cada una, formato WebP

### Responsive
- Mobile-first
- Breakpoints: 640px (sm), 768px (md), 1024px (lg)
- Testear en: iPhone SE, Galaxy S20, iPad, Desktop 1920px

## Estructura de archivos esperada