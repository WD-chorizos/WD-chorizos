/* ===================================
   CARRUSEL DE ANUNCIOS
   =================================== */

const carouselSlides = [
    {
        title: "El Verdadero Sabor Artesanal",
        subtitle: "Chorizos 100% naturales, elaborados con pasión y los mejores ingredientes",
        image: "public/images/LogoDWvacio.png"
    },
    {
        title: "Hecho con Pasión",
        subtitle: "Cada chorizo es elaborado con técnicas tradicionales y los mejores ingredientes frescos",
        image: "public/images/LogoDWvacio.png"
    },
    {
        title: "Calidad Premium Garantizada",
        subtitle: "Seleccionamos cuidadosamente cada ingrediente para ofrecerte lo mejor",
        image: "public/images/LogoDWvacio.png"
    },
    {
        title: "Tradición en Cada Bocado",
        subtitle: "Recetas ancestrales que han sido perfeccionadas por generaciones",
        image: "public/images/LogoDWvacio.png"
    }
];

let currentSlide = 0;

function renderCarousel() {
    const carouselTrack = document.getElementById('carouselTrack');
    const carouselControls = document.getElementById('carouselControls');
    
    // Limpiar slides anteriores
    carouselTrack.innerHTML = '';
    carouselControls.innerHTML = '';
    
    // Crear slides
    carouselSlides.forEach((slide, index) => {
        const slideElement = document.createElement('div');
        slideElement.className = `carousel-slide ${index === 0 ? 'active' : ''}`;
        slideElement.innerHTML = `
            <div class="carousel-slide-content">
                <h1 class="hero-title">${slide.title}</h1>
                <p class="hero-subtitle">${slide.subtitle}</p>
                <button class="btn btn-primary" onclick="document.getElementById('productos').scrollIntoView({behavior: 'smooth'})">
                    <i class="fas fa-shopping-cart"></i> Ver Productos
                </button>
            </div>
            <div class="carousel-slide-image">
                <div class="hero-logo-container">
                    <img src="${slide.image}" alt="Logo Chorizos Artesanales" class="hero-logo">
                </div>
            </div>
        `;
        carouselTrack.appendChild(slideElement);
    });
    
    // Crear controles (puntos)
    carouselSlides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.className = `carousel-dot ${index === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => goToSlide(index));
        carouselControls.appendChild(dot);
    });
    
    // Iniciar rotación automática
    startAutoRotate();
}

function goToSlide(index) {
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.carousel-dot');
    
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    slides[index].classList.add('active');
    dots[index].classList.add('active');
    
    currentSlide = index;
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % carouselSlides.length;
    goToSlide(currentSlide);
}

let autoRotateInterval;

function startAutoRotate() {
    // Cambiar slide cada 5 segundos
    autoRotateInterval = setInterval(nextSlide, 5000);
}

function stopAutoRotate() {
    clearInterval(autoRotateInterval);
}

// Pausar rotación al pasar el mouse sobre el carrusel
document.addEventListener('DOMContentLoaded', () => {
    // Renderizar carrusel
    renderCarousel();
    
    const carouselContainer = document.querySelector('.carousel-container');
    if (carouselContainer) {
        carouselContainer.addEventListener('mouseenter', stopAutoRotate);
        carouselContainer.addEventListener('mouseleave', startAutoRotate);
    }
});

/* ===================================
   PRODUCTOS - DATA Y RENDERIZADO
   =================================== */

const productos = [
    {
        id: 1,
        nombre: "Chorizo Tradicional",
        descripcion: "Nuestro clásico. Sabor auténtico con especias tradicionales.",
        precio: "$450",
        badge: "Bestseller"
    },
    {
        id: 2,
        nombre: "Chorizo Picante",
        descripcion: "Para los amantes del calor. Mezcla especial de pimientos picantes.",
        precio: "$480",
        badge: "Picante"
    },
    {
        id: 3,
        nombre: "Chorizo de Humo",
        descripcion: "Ahumado artesanalmente. Sabor profundo y envolvente.",
        precio: "$520",
        badge: "Premium"
    },
    {
        id: 4,
        nombre: "Chorizo Criollo",
        descripcion: "Receta criolla auténtica. Tradición en cada mordida.",
        precio: "$490",
        badge: "Tradicional"
    },
    {
        id: 5,
        nombre: "Chorizo Mini",
        descripcion: "Perfecto para compartir. Porciones individuales de puro sabor.",
        precio: "$350",
        badge: "Nuevo"
    },
    {
        id: 6,
        nombre: "Pack Variado",
        descripcion: "Prueba todos nuestros sabores. El favorito para regalo.",
        precio: "$1200",
        badge: "Oferta"
    }
];

// Renderizar productos
function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    
    productos.forEach((producto, index) => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card fadeInUp';
        productCard.style.animationDelay = `${index * 0.1}s`;
        
        productCard.innerHTML = `
            <div class="product-image">
                <div class="placeholder-image">
                    <i class="fas fa-drumstick-bite"></i>
                    <p>Imagen</p>
                </div>
            </div>
            <div class="product-content">
                <h3 class="product-name">${producto.nombre}</h3>
                <div class="product-price">${producto.precio}</div>
                <a href="https://wa.me/5492324000000?text=Hola%20Chorizos%20Artesanales%20Me%20interesa%20comprar%20${encodeURIComponent(producto.nombre)}" 
                   target="_blank" 
                   class="btn btn-whatsapp">
                    <i class="fas fa-whatsapp"></i> Comprar
                </a>
            </div>
        `;
        
        productsGrid.appendChild(productCard);
    });
}

/* ===================================
   MENU HAMBURGUESA
   =================================== */

const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Cerrar menú al hacer clic en un enlace
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

/* ===================================
   ANIMACIONES AL HACER SCROLL
   =================================== */

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar todos los elementos con clase fadeInUp
document.querySelectorAll('.fadeInUp').forEach(element => {
    observer.observe(element);
});

/* ===================================
   SMOOTH SCROLL
   =================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

/* ===================================
   COPIAR AL PORTAPAPELES
   =================================== */

function copiarAlPortapapeles(texto) {
    navigator.clipboard.writeText(texto).then(() => {
        // Crear notificación
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #25D366;
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 10000;
            animation: slideInRight 0.3s ease forwards;
        `;
        notification.innerHTML = `
            <i class="fas fa-check-circle"></i> ¡Copiado al portapapeles!
        `;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideInLeft 0.3s ease forwards';
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    }).catch(err => {
        console.error('Error al copiar:', err);
    });
}

/* ===================================
   FORMULARIO DE CONTACTO
   =================================== */

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Obtener valores
        const nombre = this.querySelector('input[type="text"]').value;
        const telefono = this.querySelector('input[type="tel"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const mensaje = this.querySelector('textarea').value;
        
        // Construir mensaje para WhatsApp
        const textoWhatsApp = `Nombre: ${nombre}%0A` +
                             `Teléfono: ${telefono}%0A` +
                             `Email: ${email}%0A` +
                             `Mensaje: ${mensaje}`;
        
        // Redirigir a WhatsApp
        window.open(`https://wa.me/5492324000000?text=${encodeURIComponent(textoWhatsApp)}`, '_blank');
        
        // Limpiar formulario
        this.reset();
        
        // Mostrar confirmación
        const confirmation = document.createElement('div');
        confirmation.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: white;
            padding: 2rem;
            border-radius: 8px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.2);
            z-index: 10000;
            text-align: center;
        `;
        confirmation.innerHTML = `
            <i class="fas fa-check-circle" style="font-size: 3rem; color: #25D366; margin-bottom: 1rem;"></i>
            <h3 style="color: #333; margin: 1rem 0;">¡Mensaje Enviado!</h3>
            <p style="color: #666;">Te contactaremos pronto por WhatsApp</p>
        `;
        
        document.body.appendChild(confirmation);
        
        setTimeout(() => {
            confirmation.remove();
        }, 3000);
    });
}

/* ===================================
   EFECTOS DE SCROLL PARALLAX
   =================================== */

window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const heroTitle = document.querySelector('.hero-title');
    
    if (heroTitle && scrollY < window.innerHeight) {
        heroTitle.style.transform = `translateY(${scrollY * 0.5}px)`;
    }
});

/* ===================================
   ANIMACIÓN DE HOVER EN TARJETAS
   =================================== */

document.querySelectorAll('.product-card, .feature-card, .ingredient-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

/* ===================================
   CONTADOR DE VISITAS (OPCIONAL)
   =================================== */

function inicializarContador() {
    let visitas = localStorage.getItem('chorizos_visitas');
    visitas = visitas ? parseInt(visitas) + 1 : 1;
    localStorage.setItem('chorizos_visitas', visitas);
    
    console.log(`%cVisitas: ${visitas}`, 'color: #FF6F00; font-size: 14px; font-weight: bold;');
}

/* ===================================
   INICIALIZACIÓN
   =================================== */

document.addEventListener('DOMContentLoaded', () => {
    renderCarousel();
    renderProducts();
    inicializarContador();
    
    // Animar elementos en view al cargar
    document.querySelectorAll('.fadeInUp').forEach(element => {
        observer.observe(element);
    });
});

/* ===================================
   ACCIONES DE BOTONES
   =================================== */

// Botón de envío de formulario ya manejado arriba

// Agregar efecto ripple a botones
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: rgba(255, 255, 255, 0.5);
            border-radius: 50%;
            left: ${x}px;
            top: ${y}px;
            pointer-events: none;
            animation: ripple-animation 0.6s ease-out;
        `;
        
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Agregar estilos para animación ripple
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple-animation {
        0% {
            transform: scale(0);
            opacity: 1;
        }
        100% {
            transform: scale(1);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

/* ===================================
   VALIDACIÓN DE FORMULARIO
   =================================== */

document.querySelectorAll('input, textarea').forEach(field => {
    field.addEventListener('focus', function() {
        this.style.borderColor = '#FF6F00';
    });
    
    field.addEventListener('blur', function() {
        this.style.borderColor = '#ddd';
    });
});
