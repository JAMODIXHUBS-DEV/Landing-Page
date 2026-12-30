// Arithmetic Operators

let a = 20;
let b = 5;

console.log(a + b); // Addition
console.log(a - b); // Subtraction
console.log(a * b); // Multiplication
console.log(a / b); // Division
console.log(a % b); // Modulus (remainder)

// Assignment shortcut +=
let score = 10;
score += 5;
console.log(score);

// Increment shortcut ++
let count = 5;
count++;
console.log(count);
// Comparison Operators

let a = 20;
let b = 10;

console.log(a > b);   // true
console.log(a < b);   // false
console.log(a >= b);  // true
console.log(a <= b);  // false
console.log(a === b); // false
console.log(a !== b); // true

// Voting Eligibility Checker

const age = Number(prompt("Enter your age:"));

if (age >= 18) {
    console.log("You can vote.");
} else {
    console.log("You are too young to vote.");
}
