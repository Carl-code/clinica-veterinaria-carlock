# 🐾 Dr. Vet. Clínica Veterinaria Oscar Carlock

Sitio web profesional y moderno para la Clínica Veterinaria Dr. Oscar Carlock en Salina Cruz, Oaxaca.

## ✨ Características

- **Diseño Moderno y Profesional**: Interfaz limpia con animaciones suaves
- **Responsive**: Optimizado para todos los dispositivos (móvil, tablet, desktop)
- **Componentes Modulares**: Arquitectura organizada con React
- **Animaciones Atractivas**: Transiciones y efectos visuales con Tailwind CSS
- **SEO Optimizado**: Meta tags para búsqueda local
- **Botón de WhatsApp Flotante**: Contacto rápido y accesible
- **Google Maps Integrado**: Ubicación exacta de la clínica

## 🚀 Tecnologías

- **React 18**: Framework de JavaScript
- **Vite**: Build tool rápido y moderno
- **Tailwind CSS**: Framework de estilos utility-first
- **Lucide React**: Iconos modernos y elegantes
- **Framer Motion**: Librería de animaciones (opcional)

## 📦 Instalación

### Requisitos Previos

- Node.js (versión 16 o superior)
- npm o yarn

### Pasos de Instalación

1. **Descomprimir el archivo ZIP**
   ```bash
   unzip veterinaria-oscar-carlock.zip
   cd veterinaria-project
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Ejecutar en modo desarrollo**
   ```bash
   npm run dev
   ```
   El sitio estará disponible en `http://localhost:3000`

4. **Compilar para producción**
   ```bash
   npm run build
   ```
   Los archivos optimizados estarán en la carpeta `dist/`

## 📁 Estructura del Proyecto

```
veterinaria-project/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Barra de navegación
│   │   ├── Hero.jsx            # Sección principal
│   │   ├── About.jsx           # Sobre la clínica
│   │   ├── Services.jsx        # Servicios veterinarios
│   │   ├── Testimonials.jsx    # Reseñas de clientes
│   │   ├── Location.jsx        # Ubicación y horarios
│   │   ├── CTA.jsx             # Llamado a la acción
│   │   ├── Footer.jsx          # Pie de página
│   │   └── WhatsAppButton.jsx  # Botón flotante de WhatsApp
│   ├── App.jsx                 # Componente principal
│   ├── main.jsx                # Punto de entrada
│   └── index.css               # Estilos globales
├── index.html                  # HTML principal
├── package.json                # Dependencias
├── tailwind.config.js          # Configuración de Tailwind
├── vite.config.js              # Configuración de Vite
└── README.md                   # Este archivo
```

## 🎨 Personalización

### Colores

Los colores principales se pueden modificar en `tailwind.config.js`:

```javascript
colors: {
  primary: {
    // Verde principal de la clínica
    500: '#22c55e',
    600: '#16a34a',
    700: '#15803d',
  }
}
```

### Contenido

El contenido de cada sección se puede modificar directamente en los componentes correspondientes en `src/components/`.

### Información de Contacto

Actualiza los siguientes valores en los componentes:
- Teléfono: `971 714 6336`
- WhatsApp: `https://wa.me/529717146336`
- Dirección: `Avila Camacho 13-Local 11, Cantarranas, 70680 Salina Cruz, Oax.`

## 🌐 Despliegue

### Opciones de Hosting Gratuito

1. **Vercel** (Recomendado)
   ```bash
   npm install -g vercel
   vercel
   ```

2. **Netlify**
   - Conecta tu repositorio o arrastra la carpeta `dist/`

3. **GitHub Pages**
   - Configura el repositorio y habilita GitHub Pages

### Build para Producción

```bash
npm run build
```

Esto generará los archivos optimizados en la carpeta `dist/` listos para subir a cualquier servidor web.

## 📱 Características Principales

### Hero Section
- Título emocional y llamativo
- Calificación destacada (4.7/5 - 144 reseñas)
- Botones de acción: Llamar y Agendar
- Animaciones suaves de entrada

### Sobre la Clínica
- Presentación del Dr. Oscar Carlock
- Valores y compromiso
- Características destacadas con iconos

### Servicios
- 6 servicios principales con iconos y descripciones
- Cards con efectos hover
- Call-to-action integrado

### Testimonios
- Reseñas reales de clientes
- Calificación general visible
- Estadísticas de satisfacción

### Ubicación
- Google Maps integrado
- Horarios completos (Lun-Dom)
- Información de contacto
- Botones de navegación

### CTA Final
- Mensaje emocional
- Botones destacados de llamada y WhatsApp
- Información de disponibilidad

### Footer
- Información completa de contacto
- Enlaces rápidos
- Redes sociales
- Copyright

## 🔧 Soporte

Para soporte o dudas sobre el sitio web:
- **Email**: contacto@ejemplo.com
- **Teléfono**: 971 714 6336

## 📄 Licencia

© 2026 Dr. Vet. Clínica Veterinaria Oscar Carlock. Todos los derechos reservados.

---

**Desarrollado con ❤️ para las mascotas de Salina Cruz**
