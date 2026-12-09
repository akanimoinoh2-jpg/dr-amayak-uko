const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav a");
const backToTop = document.querySelector(".back-to-top");
function updateOnScroll() {
  let current = "home";
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 150) current = section.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
  backToTop.classList.toggle("visible", window.scrollY > 500);
}
window.addEventListener("scroll", updateOnScroll, { passive: true });
updateOnScroll();
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
document.getElementById("year").textContent = new Date().getFullYear();

const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox.querySelector("img");
document.querySelectorAll(".gallery-item").forEach(item => {
  item.addEventListener("click", () => {
    lightboxImage.src = item.dataset.image;
    lightboxImage.alt = item.querySelector("img").alt;
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  });
});
function closeLightbox() {
  lightbox.classList.remove("open");
  document.body.style.overflow = "";
}
lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", event => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeLightbox();
});


// Publications search and topic filter
const publicationSearch = document.getElementById("publication-search");
const publicationFilter = document.getElementById("publication-filter");
const publicationCards = [...document.querySelectorAll(".publication-record")];
const publicationCount = document.getElementById("publication-count");
function filterPublications() {
  if (!publicationSearch || !publicationFilter) return;
  const query = publicationSearch.value.trim().toLowerCase();
  const topic = publicationFilter.value;
  let visible = 0;
  publicationCards.forEach(card => {
    const matchesText = card.dataset.search.includes(query) || card.textContent.toLowerCase().includes(query);
    const matchesTopic = topic === "all" || card.dataset.topic === topic;
    const show = matchesText && matchesTopic;
    card.hidden = !show;
    if (show) visible++;
  });
  publicationCount.textContent = `${visible} ${visible === 1 ? "record" : "records"}`;
}
publicationSearch?.addEventListener("input", filterPublications);
publicationFilter?.addEventListener("change", filterPublications);
