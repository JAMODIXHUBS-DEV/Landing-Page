// DAY 22: ARRAYS AND LOOPS

// Creating an array of five hobbies
const hobbies = [
    "Football",
    "Coding",
    "Reading",
    "Music",
    "Photography"
];

// Print the first hobby
console.log("First Hobby:", hobbies[0]);

// Print the number of hobbies
console.log("Total Hobbies:", hobbies.length);


// Add a new hobby using push()
hobbies.push("hairdressing");

console.log("After adding:", hobbies);

// Remove the last hobby using pop()
hobbies.pop();

console.log("After removing:", hobbies);

// Change an item using its index
hobbies[1] = "Web Development";

console.log("After updating:", hobbies);



console.log("Numbers from 1 to 10:");

for (let i = 1; i <= 10; i++) {
    console.log(i);
}


let number = 7;

console.log("Multiplication Table of " + number);

for (let i = 1; i <= 12; i++) {
    console.log(number + " x " + i + " = " + (number * i));
}

console.log("My Hobbies:");

for (let hobby of hobbies) {
    console.log("i enjoy" hobby);
}



let count = 1;

console.log("Counting from 1 to 5:");

while (count <= 5) {
    console.log(count);
    count++;
}
