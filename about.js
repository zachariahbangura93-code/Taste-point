document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("mobile-menu");
  const navLinks = document.getElementById("nav-links");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => navLinks.classList.toggle("active"));
  }

  const pillars = [
    { title: "Fresh Local Ingredients", text: "Prepared daily with local produce and traditional spices." },
    { title: "Local Drinks", text: "Chilled Ginger Beer, Bissap, and Coconut Water." },
    { title: "Event Catering", text: "Reliable group packs for campus and family events." }
  ];

  const box = document.getElementById("about-highlights");
  if (!box) return;

  box.innerHTML = pillars
    .map((p) => `<div class="value-pill"><h3>${p.title}</h3><p>${p.text}</p></div>`)
    .join("");
});