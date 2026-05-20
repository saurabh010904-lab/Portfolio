AOS.init();

// Loader
setTimeout(() => {
  document.getElementById("loader").style.display = "none";
}, 3000);

// Typing
const words = ["Frontend Developer", "Web Designer", "Student"];
let i = 0, j = 0, deleting = false;

function typeEffect() {
  const current = words[i];
  document.getElementById("typing").textContent =
    deleting ? current.substring(0, j--) : current.substring(0, j++);

  if (!deleting && j === current.length + 1) deleting = true;
  else if (deleting && j === 0) {
    deleting = false;
    i = (i + 1) % words.length;
  }
  setTimeout(typeEffect, deleting ? 80 : 120);
}
typeEffect();

// Scroll bar
window.onscroll = () => {
  const scrollTop = document.documentElement.scrollTop;
  const height =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;
  document.getElementById("scrollBar").style.width =
    (scrollTop / height) * 100 + "%";
};

// Cursor follow
const cursor = document.querySelector(".cursor");
document.addEventListener("mousemove", e => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});

// GSAP
gsap.from(".navbar", { y: -60, opacity: 0, duration: 1 });
gsap.from(".hero h1", { y: 60, opacity: 0, duration: 1 });

// Particles
particlesJS("particles-js", {
  particles: {
    number: { value: 80 },
    move: { speed: 2 },
    size: { value: 3 },
    line_linked: { enable: true },
    color: { value: "#00ffff" }
  }
});
