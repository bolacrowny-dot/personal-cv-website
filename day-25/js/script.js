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