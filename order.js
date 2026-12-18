document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("mobile-menu");
  const navLinks = document.getElementById("nav-links");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => navLinks.classList.toggle("active"));
  }

  const STORAGE_KEY = "tastepoint_cart_v1";
  const body = document.getElementById("cart-body");
  const subtotalEl = document.getElementById("subtotal");
  const feeEl = document.getElementById("fee");
  const totalEl = document.getElementById("total");

  function renderCart() {
    if (!body || !subtotalEl || !feeEl || !totalEl) return;
    const cart = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    body.innerHTML = cart.length
      ? cart
          .map(
            (item, i) => `
          <tr>
            <td>${item.name}</td>
            <td>${item.qty}</td>
            <td>SLE ${item.price * item.qty}</td>
            <td><button type="button" class="btn btn-sm del-item" data-i="${i}">✕</button></td>
          </tr>
        `
          )
          .join("")
      : `<tr><td colspan="4">Your cart is empty.</td></tr>`;

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const fee = cart.length ? 20 : 0;
    subtotalEl.textContent = `SLE ${subtotal}`;
    feeEl.textContent = `SLE ${fee}`;
    totalEl.textContent = `SLE ${subtotal + fee}`;

    body.querySelectorAll(".del-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        cart.splice(Number(btn.dataset.i), 1);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
        renderCart();
      });
    });
  }

  const orderForm = document.getElementById("order-form");
  if (orderForm) {
    orderForm.addEventListener("submit", (e) => {
      e.preventDefault();
      localStorage.setItem(STORAGE_KEY, "[]");
      renderCart();
      orderForm.reset();
      const status = document.getElementById("order-status");
      if (status) status.textContent = "Order placed! TastePoint at Jui Junction will prepare it shortly.";
    });
  }

  renderCart();
});