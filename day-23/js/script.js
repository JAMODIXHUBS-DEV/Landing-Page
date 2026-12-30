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
