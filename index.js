document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("mobile-menu");
  const navLinks = document.getElementById("nav-links");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => navLinks.classList.toggle("active"));
  }

  const favorites = [
    { name: "Cassava Leaves", desc: "Traditional stew served with warm rice.", price: 80 },
    { name: "Groundnut Soup", desc: "Creamy stew served with tender chicken.", price: 80 },
    { name: "Potato Leaves", desc: "Flavourful leaf stew cooked with local spices.", price: 80 },
    { name: "Salone Jollof Rice", desc: "Rich tomato-spiced rice with local flavours.", price: 85 }
  ];

  const container = document.getElementById("home-favorites");
  if (!container) return;

  container.innerHTML = favorites
    .map(
      (item) => `
      <article class="fav-card">
        <div>
          <h3>${item.name}</h3>
          <p>${item.desc}</p>
        </div>
        <div>
          <p class="fav-price">SLE ${item.price}</p>
          <a href="order.html" class="btn btn-primary btn-sm">Order Now</a>
        </div>
      </article>
    `
    )
    .join("");
});