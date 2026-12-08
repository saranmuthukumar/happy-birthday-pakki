const overlay = document.getElementById("surpriseOverlay");
const openBtn = document.getElementById("openBtn");
const closeBtn = document.getElementById("closeBtn");
const celebrateBtn = document.getElementById("celebrateBtn");
const heartBtn = document.getElementById("heartBtn");
const toast = document.getElementById("toast");

function openSurprise() {
  overlay.classList.add("show");
  overlay.setAttribute("aria-hidden", "false");
}
function closeSurprise() {
  overlay.classList.remove("show");
  overlay.setAttribute("aria-hidden", "true");
}
openBtn.addEventListener("click", openSurprise);
closeBtn.addEventListener("click", closeSurprise);
overlay.addEventListener("click", (event) => {
  if (event.target === overlay) closeSurprise();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeSurprise();
});

function heartBurst(count = 34) {
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");
    heart.className = "particle";
    heart.textContent = Math.random() > 0.25 ? "♥" : "✦";
    heart.style.left = `${35 + Math.random() * 30}%`;
    heart.style.top = `${48 + Math.random() * 15}%`;
    heart.style.setProperty("--x", `${(Math.random() - 0.5) * 520}px`);
    heart.style.animationDelay = `${Math.random() * 0.35}s`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 2300);
  }
}
function showToast() {
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2300);
}
celebrateBtn.addEventListener("click", () => {
  closeSurprise();
  heartBurst(55);
  showToast();
});
heartBtn.addEventListener("click", () => {
  heartBurst(45);
  showToast();
});


// Photo gallery lightbox: tap a memory to enlarge it and browse all ten.
const galleryButtons = [...document.querySelectorAll(".memory-photo")];
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxCaption = document.getElementById("lightboxCaption");
let activePhoto = 0;

function showPhoto(index) {
  activePhoto = (index + galleryButtons.length) % galleryButtons.length;
  const button = galleryButtons[activePhoto];
  const image = button.querySelector("img");
  lightboxImage.src = button.dataset.photo;
  lightboxImage.alt = image.alt;
  lightboxCaption.textContent = button.querySelector(".photo-caption").textContent;
}
function openLightbox(index) {
  showPhoto(index);
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
}
galleryButtons.forEach((button, index) => button.addEventListener("click", () => openLightbox(index)));
document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
document.getElementById("lightboxPrev").addEventListener("click", () => showPhoto(activePhoto - 1));
document.getElementById("lightboxNext").addEventListener("click", () => showPhoto(activePhoto + 1));
lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", event => {
  if (!lightbox.classList.contains("open")) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") showPhoto(activePhoto - 1);
  if (event.key === "ArrowRight") showPhoto(activePhoto + 1);
});


// Soft floating hearts drift through the background without blocking taps.
(() => {
  const sky = document.getElementById("heartSky");
  if (!sky || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const symbols = ["♥", "♡", "❤", "ღ"];
  function spawnSkyHeart() {
    const heart = document.createElement("span");
    heart.className = "sky-heart";
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.fontSize = `${10 + Math.random() * 19}px`;
    heart.style.setProperty("--drift", `${Math.round((Math.random() - .5) * 150)}px`);
    const duration = 9 + Math.random() * 9;
    heart.style.animationDuration = `${duration}s`;
    sky.appendChild(heart);
    setTimeout(() => heart.remove(), duration * 1000 + 300);
  }
  // Staggered hearts: gentle on mobile and desktop.
  for (let i = 0; i < 7; i++) setTimeout(spawnSkyHeart, i * 650);
  setInterval(spawnSkyHeart, window.innerWidth < 600 ? 1500 : 1050);
})();

// Small heart burst when the visitor taps the page (excluding buttons and links).
document.addEventListener("click", (event) => {
  if (event.target.closest("button, a, input, textarea")) return;
  const heart = document.createElement("span");
  heart.className = "particle";
  heart.textContent = "♥";
  heart.style.left = `${event.clientX}px`;
  heart.style.top = `${event.clientY}px`;
  heart.style.setProperty("--x", `${(Math.random() - .5) * 90}px`);
  heart.style.animation = "heartPop .9s ease-out forwards";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 1000);
});
