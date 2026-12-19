document.addEventListener("DOMContentLoaded", () => {
  // Mobile Navigation Toggle
  const menuToggle = document.getElementById("mobile-menu");
  const navLinks = document.getElementById("nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });
  }

  // Cart State (stored in localStorage so menu additions carry into order.html)
  const STORAGE_KEY = "tastepoint_cart_v1";
  let fulfillmentMode = "delivery";
  const DELIVERY_FEE = 20;

  function getCart() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  }

  function saveCart(cart) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }

  function formatSLE(amount) {
    return `SLE ${Number(amount).toLocaleString()}`;
  }

  function addItemToCart(name, price) {
    const cart = getCart();
    const numericPrice = Number(price) || 0;
    const existing = cart.find((item) => item.name === name);

    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ name, price: numericPrice, qty: 1 });
    }

    saveCart(cart);
    renderOrderPage();
  }

  // Menu Page "Add to Cart" buttons
  document.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.dataset.name;
      const price = btn.dataset.price;
      if (!name || !price) return;

      addItemToCart(name, price);
      const originalText = btn.textContent;
      btn.textContent = "Added ✓";
      setTimeout(() => {
        btn.textContent = originalText;
      }, 900);
    });
  });

  // Order Page Quick-Add buttons
  document.querySelectorAll(".quick-add-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      addItemToCart(btn.dataset.name, btn.dataset.price);
    });
  });

  function renderOrderPage() {
    const tbody = document.getElementById("cart-items-body");
    const subtotalEl = document.getElementById("cart-subtotal");
    const deliveryFeeEl = document.getElementById("delivery-fee");
    const totalEl = document.getElementById("cart-total");

    if (!tbody || !subtotalEl || !deliveryFeeEl || !totalEl) return;

    const cart = getCart();
    tbody.innerHTML = "";

    if (cart.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="5" style="text-align:center; padding: 24px;">
            Your cart is empty. Add dishes from the <a href="menu.html">Menu</a> or use Quick Add below.
          </td>
        </tr>
      `;
    } else {
      cart.forEach((item, index) => {
        const lineTotal = item.price * item.qty;
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td><strong>${item.name}</strong></td>
          <td>${formatSLE(item.price)}</td>
          <td>
            <div class="qty-controls">
              <button type="button" class="qty-btn dec-btn" data-index="${index}" aria-label="Decrease quantity">−</button>
              <span class="qty-value">${item.qty}</span>
              <button type="button" class="qty-btn inc-btn" data-index="${index}" aria-label="Increase quantity">+</button>
            </div>
          </td>
          <td><strong>${formatSLE(lineTotal)}</strong></td>
          <td>
            <button type="button" class="remove-btn" data-index="${index}" aria-label="Remove ${item.name}">✕</button>
          </td>
        `;
        tbody.appendChild(tr);
      });
    }

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const activeFee = cart.length > 0 && fulfillmentMode === "delivery" ? DELIVERY_FEE : 0;
    const total = subtotal + activeFee;

    subtotalEl.textContent = formatSLE(subtotal);
    deliveryFeeEl.textContent = formatSLE(activeFee);
    totalEl.textContent = formatSLE(total);

    tbody.querySelectorAll(".inc-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const updated = getCart();
        const idx = Number(btn.dataset.index);
        if (updated[idx]) {
          updated[idx].qty += 1;
          saveCart(updated);
          renderOrderPage();
        }
      });
    });

    tbody.querySelectorAll(".dec-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const updated = getCart();
        const idx = Number(btn.dataset.index);
        if (updated[idx]) {
          if (updated[idx].qty > 1) {
            updated[idx].qty -= 1;
          } else {
            updated.splice(idx, 1);
          }
          saveCart(updated);
          renderOrderPage();
        }
      });
    });

    tbody.querySelectorAll(".remove-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const updated = getCart();
        const idx = Number(btn.dataset.index);
        updated.splice(idx, 1);
        saveCart(updated);
        renderOrderPage();
      });
    });
  }

  // Clear Cart Button
  const clearCartBtn = document.getElementById("clear-cart-btn");
  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      saveCart([]);
      renderOrderPage();
    });
  }

  // Delivery vs Pickup Toggle
  const addressGroup = document.getElementById("delivery-address-group");
  const addressInput = document.getElementById("delivery-address");
  document.querySelectorAll(".fulfillment-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".fulfillment-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      fulfillmentMode = btn.dataset.mode;

      if (addressGroup && addressInput) {
        if (fulfillmentMode === "pickup") {
          addressGroup.style.display = "none";
          addressInput.required = false;
        } else {
          addressGroup.style.display = "block";
          addressInput.required = true;
        }
      }
      renderOrderPage();
    });
  });

  // Order Checkout Submission
  const checkoutForm = document.getElementById("order-checkout-form");
  const orderFeedback = document.getElementById("order-feedback");
  if (checkoutForm && orderFeedback) {
    checkoutForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const cart = getCart();
      if (cart.length === 0) {
        orderFeedback.textContent = "Please add at least one item before placing your order.";
        orderFeedback.className = "form-feedback error";
        return;
      }

      const name = document.getElementById("customer-name")?.value.trim() || "Customer";
      orderFeedback.textContent = `Thank you, ${name}! Your ${fulfillmentMode} order has been received by TastePoint at Jui Junction.`;
      orderFeedback.className = "form-feedback success";
      saveCart([]);
      checkoutForm.reset();
      renderOrderPage();
    });
  }

  // Catering Package Selection & Form Submission
  const packageSelect = document.getElementById("catering-package");
  const cateringForm = document.getElementById("catering-form");
  document.querySelectorAll(".select-package-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (packageSelect && btn.dataset.package) {
        packageSelect.value = btn.dataset.package;
      }
      if (cateringForm) {
        cateringForm.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  const cateringFeedback = document.getElementById("catering-feedback");
  if (cateringForm && cateringFeedback) {
    cateringForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("catering-name")?.value.trim() || "Guest";
      const pkg = packageSelect?.value || "your selected package";
      cateringFeedback.textContent = `Thank you, ${name}! Your catering quote request for ${pkg} has been submitted.`;
      cateringFeedback.className = "form-feedback success";
      cateringForm.reset();
    });
  }

  // Contact Form Submission via Formspree
  const contactForm = document.getElementById("contact-form");
  const contactFeedback = document.getElementById("contact-feedback");
  if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const formData = new FormData(contactForm);

      try {
        const response = await fetch(contactForm.action, {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" }
        });

        if (response.ok) {
          if (contactFeedback) {
            contactFeedback.textContent = "Thank you! Your message has been sent to TastePoint.";
            contactFeedback.className = "form-feedback success";
          }
          contactForm.reset();
        } else {
          throw new Error("Formspree submission failed");
        }
      } catch {
        if (contactFeedback) {
          contactFeedback.textContent = "Could not send message right now. Please try again.";
          contactFeedback.className = "form-feedback error";
        }
      }
    });
  }

  renderOrderPage();
});