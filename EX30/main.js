// Function to add two numbers
function add(a, b) {
    return a + b;
}

// Function to subtract two numbers
function subtract(a, b) {
    return a - b;
}

// Function to multiply two numbers
function multiply(a, b) {
    return a * b;
}

// Function to divide two numbers
function divide(a, b) {
    return a / b;
}

// Main operate function
function operate(a, b, callback) {
    return callback(a, b);
}

// Using operate function
console.log("Addition:", operate(10, 5, add));

console.log("Subtraction:", operate(10, 5, subtract));

console.log("Multiplication:", operate(10, 5, multiply));

console.log("Division:", operate(10, 5, divide));