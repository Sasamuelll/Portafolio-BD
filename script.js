// =====================================================
// MENÚ RESPONSIVE
// =====================================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");


// Abrir y cerrar menú

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});



// =====================================================
// CERRAR MENÚ AL HACER CLICK EN UNA SECCIÓN
// =====================================================

const menuItems = document.querySelectorAll(".nav-links a");

menuItems.forEach(function (item) {

    item.addEventListener("click", function () {

        navLinks.classList.remove("active");

    });

});



// =====================================================
// BOTÓN "VOLVER ARRIBA"
// =====================================================

const topButton = document.getElementById("topButton");


// Detectar cuando el usuario hace scroll

window.addEventListener("scroll", function () {

    if (window.scrollY > 500) {

        topButton.classList.add("show");

    } else {

        topButton.classList.remove("show");

    }

});



// Cuando se presiona el botón

topButton.addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});



// =====================================================
// ANIMACIÓN DE ELEMENTOS AL APARECER
// =====================================================

const elementos = document.querySelectorAll(
    ".skill-card, .project-card, .evidence-card, .timeline-item"
);


const observer = new IntersectionObserver(

    function (entradas) {

        entradas.forEach(function (entrada) {

            if (entrada.isIntersecting) {

                entrada.target.classList.add("visible");

                observer.unobserve(entrada.target);

            }

        });

    },

    {

        threshold: 0.15

    }

);


elementos.forEach(function (elemento) {

    observer.observe(elemento);

});



// =====================================================
// AÑO AUTOMÁTICO DEL FOOTER
// =====================================================

const año = new Date().getFullYear();

const footerText = document.querySelector(".footer-content p");

if (footerText) {

    footerText.innerHTML =
        "© " +
        año +
        " Samuel Camelo — Portafolio Académico";

}



// =====================================================
// EFECTO SUAVE EN LOS BOTONES
// =====================================================

const botones = document.querySelectorAll(
    ".btn, .contact-button"
);


botones.forEach(function (boton) {

    boton.addEventListener("mouseenter", function () {

        boton.style.transition = "0.3s";

    });

});



// =====================================================
// MENSAJE DE CONSOLA
// =====================================================

console.log(
    "Portafolio de Samuel Camelo cargado correctamente."
);