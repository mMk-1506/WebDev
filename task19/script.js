const services = [
  {
    id: 1,
    name: "Dry Cleaning",
    price: 200,
    image: "https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?auto=format&fit=crop&w=900&q=60",
  },
];

let cartItems = [];
let stagedIds = new Set();
let skippedIds = new Set();

const servicesShowcase = document.getElementById("servicesShowcase");
const addedItemsList = document.getElementById("addedItemsList");
const emptyState = document.getElementById("emptyState");
const totalAmountEl = document.getElementById("totalAmount");
const bookNowBtn = document.getElementById("bookNowBtn");
const bookingHint = document.getElementById("bookingHint");
const bookingForm = document.getElementById("bookingForm");
const addSelectedToCartBtn = document.getElementById("addSelectedToCartBtn");
const scrollToBookBtn = document.getElementById("scrollToBookBtn");
const logoutBtn = document.getElementById("logoutBtn");
const usernameBadge = document.getElementById("usernameBadge");

const formatINR = (value) => `₹${value.toFixed(2)}`;

function renderServices() {
  servicesShowcase.innerHTML = services
    .map((service) => {
      const isSelected = stagedIds.has(service.id);
      const isSkipped = skippedIds.has(service.id);
      const classes = [
        "service-card",
        isSelected ? "selected" : "",
        isSkipped ? "skipped" : "",
      ]
        .filter(Boolean)
        .join(" ");

      return `
        <article class="${classes}" data-id="${service.id}">
          <div class="service-art-wrap">
            <img src="${service.image}" alt="${service.name}" />
          </div>
          <div class="service-meta">
            <h3 class="service-name">${service.name}</h3>
            <span class="service-price">${formatINR(service.price)}</span>
          </div>
          <div class="service-buttons">
            <button type="button" class="skip-btn" data-action="skip" data-id="${service.id}">
              ${isSkipped ? "Unskip ↺" : "Skip Item ⊖"}
            </button>
            <button type="button" class="add-item-btn" data-action="add" data-id="${service.id}">
              ${isSelected ? "Staged ✓" : "Add Item ⊕"}
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function syncBookingState() {
  const hasItems = cartItems.length > 0;
  bookNowBtn.disabled = !hasItems;

  if (hasItems) {
    bookingHint.className = "booking-hint success";
    bookingHint.innerHTML = `<span class="mini-info" aria-hidden="true">✓</span> ${cartItems.length} service(s) ready to book`;
  } else {
    bookingHint.className = "booking-hint error";
    bookingHint.innerHTML = `<span class="mini-info" aria-hidden="true">i</span> Add the items to the cart to book`;
  }
}

function renderAddedItems() {
  if (cartItems.length === 0) {
    emptyState.style.display = "block";
    addedItemsList.innerHTML = "";
    totalAmountEl.textContent = "₹ 0";
    syncBookingState();
    return;
  }

  emptyState.style.display = "none";
  addedItemsList.innerHTML = cartItems
    .map(
      (item, idx) => `
        <li class="added-item">
          <span>${idx + 1}</span>
          <span>${item.name}</span>
          <div class="added-item-right">
            <strong>${formatINR(item.price)}</strong>
            <button type="button" class="remove-item-btn" data-remove="${idx}" aria-label="Remove ${item.name}">
              ✕
            </button>
          </div>
        </li>
      `
    )
    .join("");

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);
  totalAmountEl.textContent = formatINR(total);
  syncBookingState();
}

function stageSelectedToCart() {
  if (stagedIds.size === 0) {
    cartItems.push(services[0]);
    renderAddedItems();
    return;
  }

  const picked = services.filter((service) => stagedIds.has(service.id));
  cartItems.push(...picked);
  stagedIds.clear();

  renderServices();
  renderAddedItems();
}

servicesShowcase.addEventListener("click", (event) => {
  const btn = event.target.closest("button[data-action]");
  if (!btn) return;

  const id = Number(btn.dataset.id);
  const action = btn.dataset.action;

  if (action === "skip") {
    if (skippedIds.has(id)) {
      skippedIds.delete(id);
    } else {
      skippedIds.add(id);
      stagedIds.delete(id);
    }
    renderServices();
  } else if (action === "add") {
    const service = services.find((item) => item.id === id);
    if (!service) return;
    skippedIds.delete(id);
    cartItems.push(service);
    renderServices();
    renderAddedItems();
  }
});

addedItemsList.addEventListener("click", (event) => {
  const btn = event.target.closest("button[data-remove]");
  if (!btn) return;

  const idx = Number(btn.dataset.remove);
  cartItems.splice(idx, 1);
  renderAddedItems();
});

addSelectedToCartBtn.addEventListener("click", stageSelectedToCart);

scrollToBookBtn.addEventListener("click", () => {
  if (cartItems.length === 0) {
    stageSelectedToCart();
  }
  document.getElementById("fullName").focus();
});

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (cartItems.length === 0) return;

  const fullName = document.getElementById("fullName").value.trim();
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  cartItems = [];
  renderAddedItems();
  bookingForm.reset();

  bookingHint.className = "booking-hint success";
  bookingHint.innerHTML = `<span class="mini-info" aria-hidden="true">✓</span> Booking confirmed for ${fullName} (${formatINR(total)})`;
});

logoutBtn.addEventListener("click", () => {
  const loggedOut = usernameBadge.textContent === "Logged Out";
  usernameBadge.textContent = loggedOut ? "Username" : "Logged Out";
});

renderServices();
renderAddedItems();