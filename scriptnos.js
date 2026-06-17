// ===============================
// HEADER DINÁMICO (SCROLL)
// ===============================
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 60) {
        header.style.background = "rgba(255,255,255,0.95)";
        header.style.backdropFilter = "blur(10px)";
        header.style.boxShadow = "0 8px 25px rgba(0,0,0,0.15)";
        header.style.padding = "10px 8%";
    } else {
        header.style.background = "white";
        header.style.backdropFilter = "none";
        header.style.boxShadow = "0 2px 10px rgba(0,0,0,.05)";
        header.style.padding = "15px 8%";
    }
});


// ===============================
// REVEAL AL HACER SCROLL
// ===============================
const elements = document.querySelectorAll("section, .card, .persona, .banner-final");

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });
}, {
    threshold: 0.2
});

sections.forEach(section => {
    section.classList.add("hidden");
    observer.observe(section);
});
// ===============================
// BOTONES COTIZAR
// ===============================
const botones = document.querySelectorAll(".btn-cotizar, .btn-banner");

botones.forEach(btn => {
    btn.addEventListener("click", (e) => {
        e.preventDefault();

        btn.style.transform = "scale(0.92)";

        setTimeout(() => {
            btn.style.transform = "scale(1)";
            alert("🚀 Cotización en desarrollo. Muy pronto estará activo.");
        }, 150);
    });
});


// ===============================
// ICONOS SOCIALES
// ===============================
const icons = document.querySelectorAll(".social i");

icons.forEach(icon => {
    icon.addEventListener("click", () => {
        icon.style.transform = "scale(1.4)";
        setTimeout(() => {
            icon.style.transform = "scale(1)";
        }, 200);
    });
});


// ===============================
// MENÚ ACTIVO (NAV)
// ===============================
const links = document.querySelectorAll("nav a");

links.forEach(link => {
    link.addEventListener("click", function () {
        links.forEach(l => l.classList.remove("active"));
        this.classList.add("active");
    });
});