// 1. Array of 5 hobbies
let hobbies = ["Coding", "Reading", "Music", "Cooking", "Travelling"];

// 2. push() add one, pop() remove last one
hobbies.push("Photography");
hobbies.pop();

// Show hobbies with for...of loop
let hobbyList = document.getElementById("hobbyList");

for (let hobby of hobbies) {
  hobbyList.innerHTML += "<li>" + hobby + "</li>";
}

// 3. for loop 1 to 10
let countText = "";

for (let i = 1; i <= 10; i++) {
  countText += i + " ";
}

document.getElementById("count").textContent = countText;

// 4. Times table for 7
let tableText = "";

for (let i = 1; i <= 10; i++) {
  tableText += "7 x " + i + " = " + (7 * i) + "<br>";
}

document.getElementById("timesTable").innerHTML = tableText;

// 5. while countdown 5 to 1
let countdownText = "";
let number = 5;

while (number >= 1) {
  countdownText += number + " ";
  number--;
}

countdownText += "Go!";
document.getElementById("countdown").textContent = countdownText;

// 6. Sum of numbers
let numbers = [10, 20, 30, 40];
let total = 0;

for (let num of numbers) {
  total += num;
}

document.getElementById("total").textContent =
  "Total of " + numbers.join(" + ") + " = " + total;