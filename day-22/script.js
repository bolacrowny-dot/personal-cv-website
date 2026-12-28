let hobbies = ["Coding", "Reading", "Music", "Cooking", "Travelling"];

console.log(hobbies[0]);
console.log(hobbies.length);

hobbies.push("Photography");
hobbies.pop();
hobbies[1] = "Drawing";

let hobbyList = document.getElementById("hobbyList");

for (let hobby of hobbies) {
  console.log("I enjoy " + hobby);
  hobbyList.innerHTML += "<li>" + hobby + "</li>";
}

let countText = "";
for (let i = 1; i <= 10; i++) {
  console.log(i);
  countText += i + " ";
}
document.getElementById("count").textContent = countText;

let tableText = "";
for (let i = 1; i <= 12; i++) {
  console.log("7 x " + i + " = " + (7 * i));
  tableText += "7 x " + i + " = " + (7 * i) + "<br>";
}
document.getElementById("timesTable").innerHTML = tableText;

let countdownText = "";
let number = 5;
while (number >= 1) {
  console.log(number);
  countdownText += number + " ";
  number--;
}
console.log("Go!");
countdownText += "Go!";
document.getElementById("countdown").textContent = countdownText;

let numbers = [10, 20, 30, 40];
let total = 0;
for (let num of numbers) {
  total += num;
}
console.log("Total = " + total);
document.getElementById("total").textContent =
  "Total of " + numbers.join(" + ") + " = " + total;