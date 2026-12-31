// Select the heading
const heading = document.querySelector("h1");

// Select the list
const list = document.querySelector("ul");

// Change the heading text
heading.textContent = "Hello from JavaScript!";

// Change the heading colour
heading.style.color = "#665191";


// Add highlight class to the heading
heading.classList.add("highlight");

// Toggle the highlight class
heading.classList.toggle("highlight");

// Remove the highlight class
heading.classList.remove("highlight");

// Select the image
const image = document.querySelector("img");

// Change the image alt attribute
image.setAttribute("alt", "My Business profile photograph");

// Create a new paragraph
const newParagraph = document.createElement("p");

// Add text to the paragraph
newParagraph.textContent = "I created this paragraph using JavaScript!";

// Add the paragraph to the webpage
document.body.append(newParagraph);
