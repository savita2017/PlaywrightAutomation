console.log("Factorial of a given number using a loop");
function factorial(n) {
    // Validate input
    if (n < 0) {
        return "Factorial is not defined for negative numbers";
    }
    
    if (n === 0 || n === 1) {
        return 1;
    }
    
    let result = 1;
    
    // Calculate factorial using loop
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    
    return result;
}

// Test cases
console.log(factorial(5));   // Output: 120
console.log(factorial(0));   // Output: 1
console.log(factorial(10));  // Output: 3628800
console.log(factorial(-5));  // Output: Factorial is not defined for negative numbers
//Power of a number using a loop
console.log("Calculating the power of a number using a loop");
function power(base, exponent) {
    // Validate input
    if (exponent < 0) {
        return "Power is not defined for negative exponents";
    }

    if (exponent === 0) {
        return 1;
    }

    let result = 1;

    // Calculate power using loop
    for (let i = 1; i <= exponent; i++) {
        result *= base;
    }

    return result;
}

// Test cases
console.log(power(2, 3));   // Output: 8
console.log(power(5, 0));   // Output: 1
console.log(power(3, 4));   // Output: 81
console.log(power(2, -3));  // Output: Power is not defined for negative exponents

//Generate Fibonacci series up to N terms
console.log("Generating Fibonacci series up to N terms");
function fibonacci(n) {
    if (n <= 0) {
        return "Please enter a positive integer";
    }
    
    let fibSeries = [];
    let a = 0, b = 1;
    
    for (let i = 1; i <= n; i++) {
        fibSeries.push(a);
        [a, b] = [b, a + b]; // Update a and b
    }
    
    return fibSeries;
}

// Test cases
console.log(fibonacci(10)); // Output: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
console.log(fibonacci(0));  // Output: Please enter a positive integer
console.log(fibonacci(1));  // Output: [0]
console.log(fibonacci(15)); // Output: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377]
