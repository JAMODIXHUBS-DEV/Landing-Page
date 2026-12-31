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
