const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "×" : "☰";
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const lightbox = document.querySelector(".lightbox");
if (lightbox.showModal) {
  const large = lightbox.querySelector("img");
  document.querySelectorAll(".shot a").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const small = link.querySelector("img");
      large.src = link.getAttribute("href");
      large.alt = small.alt;
      large.dataset.cap = small.getAttribute("width") + "px";
      large.style.maxWidth = large.dataset.cap;
      large.classList.remove("full");
      lightbox.querySelector("p").textContent = link.nextElementSibling.textContent;
      lightbox.showModal();
    });
  });
  large.addEventListener("click", () => {
    const full = large.classList.toggle("full");
    large.style.maxWidth = full ? "none" : large.dataset.cap;
  });
}
