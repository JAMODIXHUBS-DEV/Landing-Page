// Select the elements
const display = document.getElementById("display");

const addButton = document.getElementById("addButton");

const subtractButton = document.getElementById("subtractButton");

const resetButton = document.getElementById("resetButton");

// Listen for click events
addButton.addEventListener("click", addOne);

subtractButton.addEventListener("click", subtractOne);

resetButton.addEventListener("click", resetCount);

// Functions (we will complete these in Step 49)
let count = 0;

function addOne() {
    count++;
    display.textContent = count;
}

function subtractOne() {
    count--;
    display.textContent = count;
}

function resetCount() {
    count = 0;
    display.textContent = count;
}

// Select the name input and preview
const nameInput = document.getElementById("nameInput");
const namePreview = document.getElementById("namePreview");

// Listen for input events
nameInput.addEventListener("input", function() {
    namePreview.textContent = "Hello, " + nameInput.value + "!";
});
// Select the form and message
const form = document.getElementById("signupForm");
const message = document.getElementById("message");

// Listen for form submission
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = form.elements["name"].value.trim();
    const email = form.elements["email"].value.trim();

    if (name === "" || !email.includes("@")) {
        message.textContent = "Please enter your name and a valid email.";
        message.className = "error";
    } else {
        message.textContent = "Thanks, " + name + "! You are signed up.";
        message.className = "success";
        form.reset();
    }
});
