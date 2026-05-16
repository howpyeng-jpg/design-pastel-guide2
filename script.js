const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
const progressBar = document.getElementById("progressBar");
const navLinks = document.querySelectorAll(".nav a");
const sections = document.querySelectorAll("section[id]");
const logoStage = document.getElementById("logoStage");
const interactiveLogo = document.getElementById("interactiveLogo");
const cursorGlow = document.getElementById("cursorGlow");

let targetRotateX = 0;
let targetRotateY = 0;
let currentRotateX = 0;
let currentRotateY = 0;
let targetScale = 1;
let currentScale = 1;

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("open");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
  });
});

window.addEventListener("scroll", () => {
  updateProgressBar();
  updateActiveNav();
});

window.addEventListener("mousemove", (event) => {
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});

logoStage.addEventListener("mousemove", (event) => {
  const rect = logoStage.getBoundingClientRect();

  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  const centerX = rect.width / 2;
  const centerY = rect.height / 2;

  const percentX = (x - centerX) / centerX;
  const percentY = (y - centerY) / centerY;

  targetRotateY = percentX * 24;
  targetRotateX = -percentY * 24;
  targetScale = 1.045;

  const shineX = 50 + percentX * 22;
  const shineY = 36 + percentY * 18;

  interactiveLogo.style.setProperty("--shine-x", `${shineX}%`);
  interactiveLogo.style.setProperty("--shine-y", `${shineY}%`);
});

logoStage.addEventListener("mouseleave", () => {
  targetRotateX = 0;
  targetRotateY = 0;
  targetScale = 1;
  interactiveLogo.style.setProperty("--shine-x", "38%");
  interactiveLogo.style.setProperty("--shine-y", "26%");
});

function animateLogo() {
  currentRotateX += (targetRotateX - currentRotateX) * 0.08;
  currentRotateY += (targetRotateY - currentRotateY) * 0.08;
  currentScale += (targetScale - currentScale) * 0.08;

  const time = Date.now() * 0.001;
  const idleRotateZ = Math.sin(time * 0.8) * 3;
  const idleRotateY = Math.sin(time * 0.55) * 5;
  const idleRotateX = Math.cos(time * 0.5) * 4;

  interactiveLogo.style.transform = `
    rotateX(${currentRotateX + idleRotateX}deg)
    rotateY(${currentRotateY + idleRotateY}deg)
    rotateZ(${idleRotateZ}deg)
    scale(${currentScale})
  `;

  requestAnimationFrame(animateLogo);
}

function updateProgressBar() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

  progressBar.style.width = `${progress}%`;
}

function updateActiveNav() {
  let currentSectionId = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 170;

    if (window.scrollY >= sectionTop) {
      currentSectionId = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === `#${currentSectionId}`) {
      link.classList.add("active");
    }
  });
}

updateProgressBar();
updateActiveNav();
animateLogo();