/* ===============================
   PAGE LOADER
================================ */
window.addEventListener("load", () => {
    const loader = document.getElementById("loader");
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = "0";
            loader.style.transition = "0.5s";
            setTimeout(() => {
                loader.style.display = "none";
            }, 500);
        }, 800);
    }
});


/* ===============================
   AOS INITIALIZATION
================================ */
AOS.init({
    duration: 1000,
    once: true,
    offset: 80
});


/* ===============================
   TYPING EFFECT
================================ */
const typingElement = document.getElementById("typing-text");
const roles = [
    "Full Stack Developer",
    "Web Developer",
    "JavaScript Developer",
    "Problem Solver"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typingEffect() {
    if (!typingElement) return;

    let currentRole = roles[roleIndex];

    if (!deleting) {
        typingElement.textContent = currentRole.substring(0, charIndex++);
        if (charIndex > currentRole.length) {
            deleting = true;
            setTimeout(typingEffect, 1200);
            return;
        }
    } else {
        typingElement.textContent = currentRole.substring(0, charIndex--);
        if (charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typingEffect, deleting ? 60 : 120);
}

typingEffect();


/* ===============================
   SCROLL PROGRESS BAR
================================ */
window.addEventListener("scroll", () => {
    const scrollTop = document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = (scrollTop / height) * 100;
    const bar = document.getElementById("scroll-progress");
    if (bar) {
        bar.style.width = progress + "%";
    }
});


/* ===============================
   NAVBAR ACTIVE LINK
================================ */
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});


/* ===============================
   CLOSE MOBILE NAVBAR
================================ */
const navbarLinks = document.querySelectorAll(".nav-link");
const navbarCollapse = document.querySelector(".navbar-collapse");

navbarLinks.forEach(link => {
    link.addEventListener("click", () => {
        if (navbarCollapse.classList.contains("show")) {
            document.querySelector(".navbar-toggler").click();
        }
    });
});


/* ===============================
   BACK TO TOP
================================ */
const topButton = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    if (!topButton) return;
    if (window.scrollY > 500) {
        topButton.style.display = "flex";
    } else {
        topButton.style.display = "none";
    }
});

if (topButton) {
    topButton.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


/* ===============================
   PARTICLES BACKGROUND
================================ */
if (document.getElementById("particles-js")) {
    particlesJS("particles-js", {
        particles: {
            number: {
                value: 60,
                density: {
                    enable: true,
                    value_area: 800
                }
            },
            color: { value: "#6C63FF" },
            shape: { type: "circle" },
            opacity: { value: 0.4 },
            size: { value: 3 },
            line_linked: {
                enable: true,
                distance: 150,
                color: "#00D4FF",
                opacity: 0.2,
                width: 1
            },
            move: {
                enable: true,
                speed: 1.5
            }
        },
        interactivity: {
            events: {
                onhover: { enable: true, mode: "grab" },
                onclick: { enable: true, mode: "push" }
            }
        },
        retina_detect: true
    });
}


/* ===============================
   CUSTOM CURSOR
================================ */
const cursor = document.querySelector(".cursor");

if (cursor && window.innerWidth > 768) {
    cursor.style.display = "block";
    document.addEventListener("mousemove", (e) => {
        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";
    });
}


/* ===============================
   IMAGE LAZY LOADING
================================ */
document.querySelectorAll("img").forEach(img => {
    img.setAttribute("loading", "lazy");
});
