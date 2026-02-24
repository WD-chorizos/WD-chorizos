# 🌶️ Chorizos Artesanales - Página Web Premium

Una página web moderna, atractiva y completamente responsive para una marca de chorizos artesanales. Diseñada para transmitir calidad, sabor tradicional, confianza y frescura.

## ✨ Características

### Diseño Visual
- **Paleta de colores cálida**: Rojo, naranja, marrón y negro que evocan sabor y tradición
- **Tipografía moderna**: Segoe UI con tamaños jerárquicos y legibles
- **100% Responsive**: Se adapta perfectamente a dispositivos móviles, tablets y escritorio
- **Animaciones suaves**: Transiciones elegantes al hacer scroll
- **Efectos hover interactivos**: Tarjetas y botones con efectos modernos

### Secciones Implementadas

1. **🏠 Home (Inicio)**
   - Banner principal impactante con gradiente cálido
   - Título y subtítulo llamativos
   - Botón "Ver Productos" con scroll automático
   - Sección de características destacadas (3 columnas)

2. **🥘 Ingredientes**
   - Grid visual de 6 ingredientes principales
   - Íconos representativos para cada componente
   - Sección de "Proceso Artesanal Único"
   - Información clara sobre ingredientes naturales

3. **👥 Quiénes Somos**
   - Historia de la marca
   - Misión y Visión
   - Valores empresariales
   - Espacios reservados para imágenes

4. **🛒 Productos**
   - 6 productos de ejemplo (fácil de agregar más)
   - Tarjetas con imagen, nombre, descripción y precio
   - Botones directos de compra por WhatsApp
   - Badges (Bestseller, Premium, etc.)
   - Efectos hover atractivos

5. **💳 Métodos de Pago**
   - Sección de transferencia bancaria con campo copyeable
   - Espacio para código QR
   - Información de billeteras digitales
   - Badge de seguridad y confianza

6. **📧 Contáctanos**
   - Botones directos para WhatsApp, Instagram y Teléfono
   - Formulario de contacto funcional
   - Integración con WhatsApp para enviar mensajes
   - Cards informativas

7. **📄 Footer**
   - Información de contacto
   - Enlaces de navegación
   - Redes sociales
   - Derechos reservados

## 🚀 Cómo Usar

### Instalación Rápida
1. Abre `index.html` directamente en tu navegador
2. ¡Listo! La página está completamente funcional

### Personalización

#### Cambiar Números de Teléfono
Busca y reemplaza `5492324000000` con tu número real (incluye código de país sin el +)

En los archivos:
- `index.html` - Líneas con WhatsApp
- `script.js` - Formulario de contacto

#### Modificar Colores
En `style.css`, actualiza las variables CSS:
```css
:root {
    --primary-color: #D32F2F;        /* Rojo principal */
    --secondary-color: #FF6F00;      /* Naranja */
    --accent-color: #8B4513;         /* Marrón */
    --dark-color: #1a1a1a;           /* Negro */
}
```

#### Agregar Productos
En `script.js`, modifica el array `productos`:
```javascript
const productos = [
    {
        id: 1,
        nombre: "Tu Producto",
        descripcion: "Descripción",
        precio: "$XXX",
        badge: "Label"
    },
    // Agrega más aquí...
];
```

#### Actualizar Información de Cuenta Bancaria
En `index.html`, sección "Métodos de Pago":
- Reemplaza `[Nombre del Banco]`
- Actualiza número de cuenta real
- Reemplaza CBU/CLABE

#### Agregar Código QR
1. Genera un código QR para tu número de transferencia
2. Guarda la imagen como `qr.png` en la carpeta
3. Reemplaza el placeholder en la sección de pago

#### Actualizar Redes Sociales
Busca enlaces de Instagram, Facebook, etc. y reemplaza URLs:
- `https://instagram.com` → Tu perfil real
- `https://facebook.com` → Tu página real

## 📱 Responsive Breakpoints

- **Desktop**: 1200px+ (3 columnas, layout completo)
- **Tablet**: 769px - 1199px (2 columnas, menú adaptado)
- **Móvil**: 480px - 768px (1 columna, menú hamburguesa)
- **Extra pequeño**: < 480px (Optimizado para pantallas muy pequeñas)

## 🎨 Componentes Interactivos

### Animaciones Incluidas
- ✅ Fade In al hacer scroll
- ✅ Parallax en el hero
- ✅ Hover effects en tarjetas
- ✅ Menú hamburguesa responsivo
- ✅ Efectos ripple en botones
- ✅ Notificaciones al copiar

### Funcionalidades JavaScript
- Renderizado dinámico de productos
- Menú responsivo con hamburguesa
- Animaciones de scroll intersection
- Formulario de contacto funcional
- Integración con WhatsApp
- Sistema de notificaciones
- Contador de visitas (localStorage)

## 📁 Estructura de Archivos

```
chorizos/
├── index.html          # Estructura HTML
├── style.css           # Estilos y animaciones
├── script.js           # Lógica e interactividad
└── README.md           # Este archivo
```

## 🔍 SEO Básico Implementado

- Meta tags descriptivos
- Headings jerárquicos (h1, h2, h3)
- Atributos alt en imágenes
- Estructura semántica HTML5
- Open Graph ready (puedes agregar)

## ⚡ Optimizaciones

- CSS modular y organizado
- JavaScript sin dependencias externas
- Font Awesome para íconos (CDN)
- Carga rápida
- Animaciones con GPU acceleration
- Lazy loading ready

## 🎯 Requisitos Técnicos Cumplidos

✅ HTML5 semántico
✅ CSS3 con variables y gradientes
✅ JavaScript vanilla (sin frameworks)
✅ Diseño responsive 100%
✅ Animaciones suaves al scroll
✅ Paleta de colores cálida
✅ Tipografía moderna
✅ Efectos hover interactivos
✅ Footer completo
✅ Integración WhatsApp/Instagram
✅ Métodos de pago claros
✅ Profesional y generador de confianza

## 🌐 Despliegue

### Opción 1: Hosting Gratuito (GitHub Pages)
1. Crea un repositorio en GitHub
2. Sube los archivos
3. Activa GitHub Pages en Settings

### Opción 2: Netlify
1. Arrastra la carpeta a Netlify.com
2. Tu sitio estará en vivo en segundos

### Opción 3: Servidor Personal
Sube los archivos a tu servidor web por FTP

## 📞 Contacto y Soporte

Para actualizar información de contacto, números de teléfono o agregar más funcionalidades, edita los respectivos archivos según las instrucciones de personalización.

## 📄 Licencia

Esta página está disponible para uso comercial. Personalízala según tus necesidades.

---

**¡Bienvenido al mundo de los chorizos artesanales! 🌶️🔥**

Hecho con ❤️ para emprendedores gastronómicos que valoran la calidad y la tradición.
