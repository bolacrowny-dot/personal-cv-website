let count = 0;

const countDisplay = document.querySelector("#count");
const addBtn = document.querySelector("#addBtn");
const subtractBtn = document.querySelector("#subtractBtn");
const resetBtn = document.querySelector("#resetBtn");

addBtn.addEventListener("click", function () {
  count++;
  countDisplay.textContent = count;
});

subtractBtn.addEventListener("click", function () {
  count--;
  countDisplay.textContent = count;
});

resetBtn.addEventListener("click", function () {
  count = 0;
  countDisplay.textContent = count;
});
const liveName = document.querySelector("#liveName");
const preview = document.querySelector("#preview");

liveName.addEventListener("input", function () {
  if (liveName.value === "") {
    preview.textContent = "Hello, name!";
  } else {
    preview.textContent = "Hello, " + liveName.value + "!";
  }
});
const signupForm = document.querySelector("#signupForm");
const nameInput = document.querySelector("#nameInput");
const emailInput = document.querySelector("#emailInput");
const message = document.querySelector("#message");

signupForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();

  if (name === "" || email === "") {
    message.textContent = "Please fill in all fields.";
    message.style.color = "red";
  } else if (!email.includes("@") || !email.includes(".")) {
    message.textContent = "Please enter a valid email.";
    message.style.color = "red";
  } else {
    message.textContent = "Welcome, " + name + "! Sign up successful.";
    message.style.color = "green";
  }
});