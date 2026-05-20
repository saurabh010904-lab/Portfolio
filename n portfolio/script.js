
AOS.init({ duration: 1000, once: true });


let progress = 0;
const loaderText = document.getElementById("loader-text");
const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 10) + 1;
    if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setTimeout(() => {
            document.getElementById("loader").style.opacity = "0";
            setTimeout(() => {
                document.getElementById("loader").style.display = "none";
            }, 500);
        }, 500);
    }
    loaderText.innerText = `Loading Portfolio... ${progress}%`;
}, 150);


const words = ["Frontend Developer", "Full Stack Developer", "Web Designer" ];
let i = 0, j = 0, deleting = false;
function typeEffect() {
    const current = words[i];
    document.getElementById("typing").textContent = deleting ? current.substring(0, j--) : current.substring(0, j++);
    if (!deleting && j === current.length + 1) deleting = true;
    else if (deleting && j === 0) { deleting = false; i = (i + 1) % words.length; }
    setTimeout(typeEffect, deleting ? 100 : 150);
}
typeEffect();


document.addEventListener("mousemove", (e) => {
    const cursor = document.querySelector(".cursor");
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
});


window.onscroll = () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.getElementById("scrollBar").style.width = scrolled + "%";
};

particlesJS("particles-js", {
    particles: {
        number: { value: 60 },
        color: { value: "#00ffff" },
        shape: { type: "circle" },
        opacity: { value: 0.3 },
        size: { value: 3 },
        line_linked: { enable: true, distance: 150, color: "#00ffff", opacity: 0.2, width: 1 },
        move: { enable: true, speed: 2 }
    },
    interactivity: {
        events: { onhover: { enable: true, mode: "grab" } }
    }
});

AOS.init({ duration: 1000, once: true });

document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    const mailtoLink =
        "mailto:saurabh010904@gmail.com" +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(
            "Name: " + name + "\n" +
            "Email: " + email + "\n\n" +
            "Message:\n" + message
        );

    window.location.href = mailtoLink;
});




