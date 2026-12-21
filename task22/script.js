const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileMenu = document.getElementById("mobileMenu");
const chatWidgetBtn = document.getElementById("chatWidgetBtn");

if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener("click", () => {
    const isOpen = !mobileMenu.classList.contains("hidden");
    mobileMenu.classList.toggle("hidden", isOpen);
    mobileMenuBtn.setAttribute("aria-expanded", String(!isOpen));
  });
}

if (chatWidgetBtn) {
  chatWidgetBtn.addEventListener("click", () => {
    alert("Project AI Assistant: How can I help you write, plan, or share today?");
  });
}