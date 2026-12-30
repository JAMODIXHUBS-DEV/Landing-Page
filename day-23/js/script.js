// Function declaration
function greet(name) {
    console.log("Hello, " + name + "!");
}

// Calling the function
greet("Odion");
greet("Isioma");

// Function to add two numbers
function add(a, b) {
    return a + b;
}

// Store the returned result
let sum = add(15, 22);

// Display the result
console.log("Addition:", sum);

// Discount calculator function
function calculateDiscount(price, percent) {
    return price - (price * percent) / 100;
}

// Store the discounted price
let finalPrice = calculateDiscount(5000, 10);

// Display the result
console.log("Original Price: ₦5000");
console.log("Discount: 10%");
console.log("Final Price: ₦" + finalPrice);

// Function to check adulthood
function isAdult(age) {
    return age >= 18;
}

// Ask the user for their age
let personAge = Number(prompt("How old are you?"));

// Check whether the person is an adult
console.log(isAdult(personAge));

if (isAdult(personAge)) {
    console.log("You are an adult.");
} else {
    console.log("You are not an adult.");
}

// Arrow function
const multiply = (a, b) => {
    return a * b;
};

// Call the function
let result = multiply (15, 22);

// Display result
console.log("Multiplication:", result);
// Function with a default parameter
function greetUser(name = "My lady") {
    console.log("Welcome, " + name + "!");
}

// Calling the function
greetUser("Queen Gift");
greetUser();


// Function scope
function myProfile() {
    let name = "JAMODIXHUBS";
    let profession = "Aspiring Web Developer";

    console.log("Name:", name);
    console.log("Profession:", profession);
}

// Call the function
myProfile();

console.log(name);
