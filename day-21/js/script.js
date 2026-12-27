// Arithmetic operators
let number = 10;
console.log(number + 5);
console.log(number - 5);
console.log(number * 2);
console.log(number / 2);
console.log(number % 3);

number += 5;
console.log("After += :", number);

number++;
console.log("After ++ :", number);

// Comparison operators
console.log(10 > 5);
console.log(10 < 5);
console.log(10 >= 10);
console.log(10 <= 5);
console.log(10 === 10);
console.log(10 !== 5);

// Voting checker
const age = Number(prompt("Enter your age"));

if (age >= 18) {
  console.log("You can vote.");
  alert("You can vote.");
} else {
  console.log("You are too young to vote.");
  alert("You are too young to vote.");
}

// Grade program
const score = Number(prompt("Enter your score"));

if (score >= 70) {
  console.log("Grade A");
  alert("Grade A");
} else if (score >= 60) {
  console.log("Grade B");
  alert("Grade B");
} else if (score >= 50) {
  console.log("Grade C");
  alert("Grade C");
} else if (score >= 40) {
  console.log("Grade D");
  alert("Grade D");
} else {
  console.log("Grade F");
  alert("Grade F");
}

// Logical operators
const username = "Bola";
const password = "1234";

if (username === "Bola" && password === "1234") {
  console.log("Login successful");
} else {
  console.log("Wrong username or password");
}

const day = "Saturday";

if (day === "Saturday" || day === "Sunday") {
  console.log("It is weekend");
} else {
  console.log("It is a weekday");
}

const isStudent = true;
console.log(!isStudent);