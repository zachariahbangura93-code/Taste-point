document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("mobile-menu");
  const navLinks = document.getElementById("nav-links");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => navLinks.classList.toggle("active"));
  }

  const pkgSelect = document.getElementById("catering-pkg");
  const cateringForm = document.getElementById("catering-form");

  document.querySelectorAll(".select-pkg").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (pkgSelect && btn.dataset.pkg) pkgSelect.value = btn.dataset.pkg;
      if (cateringForm) cateringForm.scrollIntoView({ behavior: "smooth" });
    });
  });

  if (cateringForm) {
    cateringForm.addEventListener("submit", (e) => {
      e.preventDefault();
      cateringForm.reset();
      const status = document.getElementById("catering-status");
      if (status) status.textContent = "Catering quote request received!";
    });
  }
});