// Replace these placeholders with your own EmailJS credentials before deployment
const EMAILJS_PUBLIC_KEY = "YOUR_EMAILJS_PUBLIC_KEY";
const EMAILJS_SERVICE_ID = "YOUR_EMAILJS_SERVICE_ID";
const EMAILJS_TEMPLATE_ID = "YOUR_EMAILJS_TEMPLATE_ID";

if (window.emailjs && EMAILJS_PUBLIC_KEY !== "YOUR_EMAILJS_PUBLIC_KEY") {
  emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
}

const laundryServices = [
  { id: 1, name: "Dry Cleaning", price: 200, icon: "🧥" },
  { id: 2, name: "Wash & Fold", price: 100, icon: "🧺" },
  { id: 3, name: "Ironing", price: 30, icon: "👔" },
  { id: 4, name: "Stain Removal", price: 500, icon: "✨" },
  { id: 5, name: "Leather & Suede Cleaning", price: 999, icon: "👜" },
  { id: 6, name: "Wedding Dress Cleaning", price: 2800, icon: "👗" },
];

let cart = [];

const servicesListEl = document.getElementById("servicesList");
const cartItemsListEl = document.getElementById("cartItemsList");
const emptyCartStateEl = document.getElementById("emptyCartState");
const totalAmountEl = document.getElementById("totalAmount");
const bookNowBtn = document.getElementById("bookNowBtn");
const bookingFeedbackEl = document.getElementById("bookingFeedback");
const bookingForm = document.getElementById("bookingForm");
const newsletterForm = document.getElementById("newsletterForm");
const newsletterMsgEl = document.getElementById("newsletterMessage");
const logoutBtn = document.getElementById("logoutBtn");
const navUsernameEl = document.getElementById("navUsername");

const formatINR = (amount) => `₹${amount.toFixed(2)}`;

function renderServices() {
  servicesListEl.innerHTML = laundryServices
    .map((service) => {
      const inCart = cart.some((item) => item.id === service.id);
      return `
        <div class="service-row">
          <div class="service-info">
            <span class="service-emoji" aria-hidden="true">${service.icon}</span>
            <span class="service-name">${service.name}</span>
            <span class="service-dot">•</span>
            <span class="service-price">${formatINR(service.price)}</span>
          </div>
          <button
            type="button"
            class="service-toggle-btn ${inCart ? "remove" : "add"}"
            data-id="${service.id}"
          >
            ${inCart ? "Remove Item ⊖" : "Add Item ⊕"}
          </button>
        </div>
      `;
    })
    .join("");
}

function updateBookingButtonState() {
  const hasItems = cart.length > 0;
  bookNowBtn.disabled = !hasItems;
  if (hasItems) {
    bookingFeedbackEl.className = "feedback success";
    bookingFeedbackEl.innerHTML = `<span class="info-dot" aria-hidden="true">✓</span> ${cart.length} item(s) ready for booking`;
  } else {
    bookingFeedbackEl.className = "feedback error";
    bookingFeedbackEl.innerHTML = `<span class="info-dot" aria-hidden="true">i</span> Add the items to the cart to book`;
  }
}

function renderCart() {
  if (cart.length === 0) {
    emptyCartStateEl.style.display = "block";
    cartItemsListEl.innerHTML = "";
    totalAmountEl.textContent = "₹0.00";
    updateBookingButtonState();
    return;
  }

  emptyCartStateEl.style.display = "none";
  cartItemsListEl.innerHTML = cart
    .map(
      (item, index) => `
        <li class="cart-row">
          <span>${index + 1}</span>
          <span>${item.name}</span>
          <span>${formatINR(item.price)}</span>
        </li>
      `
    )
    .join("");

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  totalAmountEl.textContent = formatINR(total);
  updateBookingButtonState();
}

servicesListEl.addEventListener("click", (event) => {
  const btn = event.target.closest("button[data-id]");
  if (!btn) return;

  const id = Number(btn.dataset.id);
  const exists = cart.some((item) => item.id === id);

  if (exists) {
    cart = cart.filter((item) => item.id !== id);
  } else {
    const service = laundryServices.find((item) => item.id === id);
    if (service) cart.push(service);
  }

  renderServices();
  renderCart();
});

bookingForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (cart.length === 0) return;

  const fullName = document.getElementById("fullName").value.trim();
  const emailId = document.getElementById("emailId").value.trim();
  const phoneNumber = document.getElementById("phoneNumber").value.trim();
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const summaryText = cart.map((item, i) => `${i + 1}. ${item.name} (${formatINR(item.price)})`).join(", ");

  bookNowBtn.disabled = true;

  try {
    if (
      window.emailjs &&
      EMAILJS_PUBLIC_KEY !== "YOUR_EMAILJS_PUBLIC_KEY" &&
      EMAILJS_SERVICE_ID !== "YOUR_EMAILJS_SERVICE_ID" &&
      EMAILJS_TEMPLATE_ID !== "YOUR_EMAILJS_TEMPLATE_ID"
    ) {
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        full_name: fullName,
        email: emailId,
        phone: phoneNumber,
        items: summaryText,
        total_amount: formatINR(total),
      });
    }

    bookingFeedbackEl.className = "feedback success";
    bookingFeedbackEl.textContent = "Thank you For Booking the Service We will get back to you soon!";

    cart = [];
    renderServices();
    renderCart();
    bookingForm.reset();
  } catch (err) {
    bookingFeedbackEl.className = "feedback error";
    bookingFeedbackEl.textContent = "Could not send confirmation email. Please check EmailJS settings.";
    updateBookingButtonState();
  }
});

newsletterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const subName = document.getElementById("subName").value.trim();
  newsletterMsgEl.textContent = `Thanks for subscribing, ${subName}!`;
  newsletterForm.reset();
});

logoutBtn.addEventListener("click", () => {
  const loggedOut = navUsernameEl.textContent === "Logged Out";
  navUsernameEl.textContent = loggedOut ? "Username" : "Logged Out";
});

renderServices();
renderCart();