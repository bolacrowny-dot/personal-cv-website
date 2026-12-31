// Select elements
const heading = document.querySelector("h1");
const paragraph = document.querySelector("p");
const button = document.querySelector("button");
const list = document.querySelector("ul");
const image = document.querySelector("img");

// Change text
heading.textContent = "Hello from JavaScript";
paragraph.textContent = "JavaScript don change this paragraph!";

// Change style directly
heading.style.color = "teal";

// Better way: use a CSS class
heading.classList.add("highlight");

// Toggle and remove class
paragraph.classList.toggle("highlight");
paragraph.classList.remove("highlight");
paragraph.classList.add("highlight");

// Change image attribute
image.src = "https://picsum.photos/300/200?random=2";
image.setAttribute("alt", "New image from JavaScript");

// Create new list items
const item1 = document.createElement("li");
item1.textContent = "A new list item";
list.append(item1);

const item2 = document.createElement("li");
item2.textContent = "Created with createElement";
list.append(item2);

const item3 = document.createElement("li");
item3.textContent = "Added with append";
list.append(item3);

// Mood changer
let happy = true;

function changeMood() {
  if (happy) {
    heading.textContent = "I am Happy 😊";
    document.body.style.backgroundColor = "#fff9c4";
  } else {
    heading.textContent = "I am Calm 😌";
    document.body.style.backgroundColor = "#e3f2fd";
  }

  happy = !happy;
}

// Run am once when page load
changeMood();

// Make button work when you click am
button.addEventListener("click", changeMood);