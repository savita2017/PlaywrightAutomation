function factorial(n) {
    if (n < 0) return undefined;
    if (n === 0 || n === 1) return 1; //"===" is used for strict equality check, 
                                    // which checks both value and type
    return n * factorial(n - 1);
}

// Example usage
const number = 5;
console.log(`Factorial of ${number} is: ${factorial(number)}`);