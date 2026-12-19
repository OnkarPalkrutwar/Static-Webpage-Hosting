const menuToggle = document.getElementById("menuToggle");
const primaryNav = document.getElementById("primaryNav");
const cartCountEl = document.getElementById("cartCount");
const toastEl = document.getElementById("toast");
const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");
const addToCartButtons = document.querySelectorAll(".add-to-cart");
const newsletterForm = document.getElementById("newsletterForm");
const emailInput = document.getElementById("emailInput");
const newsletterStatus = document.getElementById("newsletterStatus");

let cartCount = 0;
let toastTimer;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2200);
}

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    productCards.forEach((card) => {
      const matches = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !matches);
    });
  });
});

addToCartButtons.forEach((button) => {
  button.addEventListener("click", () => {
    cartCount += 1;
    if (cartCountEl) {
      cartCountEl.textContent = String(cartCount);
    }
    const productName = button.dataset.product || "Item";
    showToast(`Added "${productName}" to cart.`);
  });
});

if (newsletterForm && emailInput && newsletterStatus) {
  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = emailInput.value.trim();
    if (!email) return;
    newsletterStatus.textContent = `Thanks for subscribing, ${email}!`;
    emailInput.value = "";
  });
}
