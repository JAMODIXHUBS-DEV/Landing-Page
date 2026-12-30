// Arithmetic Operators

let a = 20;
let b = 4;

console.log(a + b); // Addition
console.log(a - b); // Subtraction
console.log(a * b); // Multiplication
console.log(a / b); // Division
console.log(a % b); // Modulus (remainder)//

// Assignment shortcut +=
let score = 10;
score += 5;
console.log(score);

// Increment shortcut ++
let count = 5;
count++;
console.log(count);
// Comparison Operators

let c = 20;
let d = 10;

console.log(c > d);   // true
console.log(c < d);   // false
console.log(c >= d);  // true
console.log(c <= d);  // false
console.log(c === d); // false
console.log(c !== d); // true

// Voting Eligibility Checker

const age = Number(prompt("Enter your age:"));

if (isNaN(age) || age <= 0) {
    console.log(`Voting Eligibility: Please enter a valid age.`);
} else if (age >= 18) {
    console.log(`Voting Eligibility: You can vote. Your age is ${age}.`);
} else {
    console.log(`Voting Eligibility: You are too young to vote. Your age is ${age}.`);
}

// Grade Program

const studentScore = Number(prompt("Enter your score:"));

if (studentScore >= 70) {
    console.log(`Grade: A | Score: ${studentScore}`);
} else if (studentScore >= 60) {
    console.log(`Grade: B | Score: ${studentScore}`);
} else if (studentScore >= 50) {
    console.log(`Grade: C | Score: ${studentScore}`);
} else if (studentScore >= 45) {
    console.log(`Grade: D | Score: ${studentScore}`);
}  else if   (studentScore <= 44) {
    console.log(`Grade: F | Score: ${studentScore}`);
} else {
    console.log("Keep Practicing");
}

console.log(`Addition: ${a + b}`);
console.log(`Subtraction: ${a - b}`);
console.log(`Multiplication: ${a * b}`);
console.log(`Division: ${a / b}`);
console.log(`Modulus: ${a % b}`);

console.log(`Assignment shortcut: ${score}`);

console.log(`Increment shortcut: ${count}`);

console.log(`20 > 10: ${c > d}`);
console.log(`20 < 10: ${c < d}`);
console.log(`20 >= 10: ${c >= d}`);
console.log(`20 <= 10: ${c <= d}`);
console.log(`20 === 10: ${c === d}`);
console.log(`20 !== 10: ${c !== d}`);

// Login Checker

const username = prompt("Enter your username:");
const password = prompt("Enter your password:");

if (username === "James" && password === "12345") {
    console.log("Login successful");
} else {
    console.log("Invalid username or password");
}

// Weekend Checker

const day = prompt("Enter a day of the week:");

if (day === "Saturday" || day === "Sunday") {
    console.log("It's the weekend!");
} else {
    console.log("It's a weekday.");
}

// NOT Logical Operator

let isLoggedIn = true;

console.log(!isLoggedIn); // false
