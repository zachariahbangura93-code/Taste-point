document.addEventListener("DOMContentLoaded", () => {
  // MOBILE NAVIGATION
  const mobileMenu = document.getElementById("mobile-menu");
  const navLinks = document.getElementById("nav-links");

  if (mobileMenu && navLinks) {
    mobileMenu.addEventListener("click", () => {
      navLinks.classList.toggle("active");
    });
  }

  // FORMSPREE API CONFIGURATION
  const FORMSPREE_ENDPOINT = "https://formspree.io/f/mjyrordw";

  // CONTACT FORM SUBMISSION
  const contactForm = document.getElementById("contact-form");
  const contactStatus = document.getElementById("contact-status");

  if (!contactForm || !contactStatus) return;

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    contactStatus.className = "contact-status loading";
    contactStatus.textContent = "Sending your message. Please wait...";

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: new FormData(contactForm),
        headers: {
          Accept: "application/json"
        }
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.errors
            ? result.errors.map((error) => error.message).join(", ")
            : "Message submission failed."
        );
      }

      // SUCCESS MESSAGE
      contactStatus.className = "contact-status success";
      contactStatus.textContent =
        "✓ Thank you! Your message has been sent successfully. TastePoint will get back to you soon.";
      contactForm.reset();
    } catch (error) {
      console.error("Formspree Error:", error);
      contactStatus.className = "contact-status error";
      contactStatus.textContent =
        "Sorry! We could not send your message. Please check your connection and try again.";
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = originalText;
    }
  });
});