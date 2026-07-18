document.addEventListener('DOMContentLoaded', () => {
    // Referencias a elementos del DOM del menú
    const btnAbrir = document.getElementById('abrir');
    const btnCerrar = document.getElementById('cerrar');
    const navMenu = document.getElementById('nav');

    // Handler encargado de la apertura del menú de navegación 
    function handleMenuOpen() {
        navMenu.classList.add('visible');
        btnAbrir.style.display = 'none';
        btnCerrar.style.display = 'block';
    }

    // Handler encargado del cierre del menú de navegación.
    function handleMenuClose() {
        navMenu.classList.remove('visible');
        btnCerrar.style.display = 'none';
        btnAbrir.style.display = 'block';
    }

    // Asignación estructurada de Handlers a los eventos click
    if (btnAbrir && btnCerrar) {
        btnAbrir.addEventListener('click', handleMenuOpen);
        btnCerrar.addEventListener('click', handleMenuClose);
    }

    // REPRODUCTOR DE VÍDEO AUTOMÁTICO OPTIMIZADO
    const videoFondo = document.querySelector('video');
    
    function attemptVideoPlay() {
        if (videoFondo) {
            videoFondo.play().catch(error => {
                console.warn("La reproducción automática requiere interacción previa del usuario:", error);
            });
        }
    }

    // Evento de fallback: activa reproducción al primer click en el documento
    document.body.addEventListener('click', () => {
        attemptVideoPlay();
    }, { once: true });
    
    attemptVideoPlay();
});

// SISTEMA DE GALERÍA LIGHTBOX 

const lightboxContainer = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImage");
const lightboxPrev = document.getElementById("lightboxPrev");
const lightboxNext = document.getElementById("lightboxNext");
const galleryItems = document.querySelectorAll('.galeria_item');

let currentImageIndex = 0;
let imagesArray = [];

// Mapeo inicial de fuentes de imágenes de la galería
if (galleryItems.length > 0) {
    imagesArray = Array.from(galleryItems).map(item => {
        const imgElement = item.querySelector('.galeria_img');
        return imgElement ? imgElement.src : '';
    });
}


function hasLightboxActive() {
    return lightboxContainer.classList.contains('active');
}

// Actualiza la ruta src del elemento de imagen dentro del Lightbox.
function updateLightboxView() {
    if (lightboxImg && imagesArray[currentImageIndex]) {
        lightboxImg.src = imagesArray[currentImageIndex];
    }
}

// Handler para abrir el lightbox en la imagen seleccionada.
function handleLightboxOpen(index) {
    currentImageIndex = index;
    updateLightboxView();
    if (lightboxContainer) {
        lightboxContainer.classList.add('active');
        document.body.style.overflow = 'hidden'; // Bloquea scroll de fondo
    }
}

// Handler de navegación para avanzar a la siguiente imagen.
function handleNextImage(event) {
    if (event) event.stopPropagation();
    currentImageIndex = (currentImageIndex + 1) % imagesArray.length;
    updateLightboxView();
}

// Handler de navegación para retroceder a la imagen anterior.
function handlePrevImage(event) {
    if (event) event.stopPropagation();
    currentImageIndex = (currentImageIndex - 1 + imagesArray.length) % imagesArray.length;
    updateLightboxView();
}

// Handler para cerrar el Lightbox al interactuar fuera del contenido.
function handleLightboxClose(event) {
    if (event.target === lightboxContainer) {
        lightboxContainer.classList.remove('active');
        document.body.style.overflow = 'auto'; // Restaura scroll
    }
}

// Asignación formal de handlers a los componentes del Lightbox
if (galleryItems.length > 0) {
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => handleLightboxOpen(index));
    });
}

if (lightboxNext) lightboxNext.addEventListener('click', handleNextImage);
if (lightboxPrev) lightboxPrev.addEventListener('click', handlePrevImage);
if (lightboxContainer) lightboxContainer.addEventListener('click', handleLightboxClose);