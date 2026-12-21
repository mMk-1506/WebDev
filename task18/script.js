const greetingEl = document.getElementById("greeting");
const nameInput = document.getElementById("nameInput");
const greetBtn = document.getElementById("greetBtn");
const colorBoxes = document.querySelectorAll(".color-box");

function updateGreeting() {
  const name = nameInput.value.trim();
  greetingEl.textContent = name ? `Hello, ${name}` : "Hello";
}

greetBtn.addEventListener("click", updateGreeting);

nameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    updateGreeting();
  }
});

colorBoxes.forEach((box) => {
  box.addEventListener("click", () => {
    const color = box.dataset.color || box.textContent.trim();
    box.style.backgroundColor = color;
    box.style.color = color === "yellow" || color === "red" ? "#111827" : "#ffffff";
  });
});