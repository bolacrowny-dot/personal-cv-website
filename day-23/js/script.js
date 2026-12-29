function greet(name = "friend") {
  return `Hello, ${name}!`;
}

console.log(greet("Bola"));
console.log(greet("Ada"));
console.log(greet());

const add = (a, b) => a + b; 

const sum = add(10, 5);
console.log(sum);

function calculateDiscount(price, percent) {
  return price - (price * percent) / 100;
}

console.log(calculateDiscount(5000, 10));

function isAdult(age) {
  return age >= 18;
}

console.log(isAdult(17));

if (isAdult(20)) {
  console.log("You are an adult");
} else {
  console.log("You are not an adult yet");
}

function testScope() {
  const secret = "I am inside the function";
  console.log(secret);
}

testScope();
// console.log(secret);
