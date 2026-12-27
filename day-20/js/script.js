console.log("Hello, JavaScript!");

// Name will not change, so I used const
const name = "Bola";

// Age can change, so I used let
let age = 23;

const isStudent = true;

console.log(typeof name);
console.log(typeof age);
console.log(typeof isStudent);

const message = `I am ${name} and I am ${age} years old.`;
console.log(message);

const currentYear = 2026;
const birthYear = currentYear - age;
console.log("Birth year:", birthYear);

console.log(age + 5);
console.log(age - 5);
console.log(age * 2);
console.log(age / 2);
console.log(age % 3);

age = age + 1;
console.log("Next age:", age);