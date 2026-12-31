// Select HTML elements using their IDs

const heading = document.querySelector("#main-heading");

const description = document.querySelector("#description");

const button = document.querySelector("#mood-button");

const list = document.querySelector("#hobby-list");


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
const image = document.querySelector("#profile-image");


// Change the image alt attribute
image.setAttribute("alt", "My Business profile photograph");

// Create a new paragraph
const newParagraph = document.createElement("p");

// Add text to the paragraph
newParagraph.textContent = "I created this paragraph using JavaScript!";

// Add the paragraph to the webpage
document.body.append(newParagraph);

// Change the paragraph text
description.textContent = "I am learning JavaScript DOM manipulation!";

// Change the button text
button.textContent = "Click Me!";

// Listen for button clicks
button.addEventListener("click", function() {
    heading.textContent = "You clicked the button!";

    document.body.style.backgroundColor = "#F4B400";

   image.setAttribute("src", "images/new-profile.jpg");

    image.setAttribute("alt", "My updated profile picture");
});

// Mood changer practice
heading.textContent = "My Mood Has Changed!";
heading.style.color = "#665191";
heading.classList.add("highlight");
