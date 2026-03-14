function checkEvenOrOdd(num) {
    if (num % 2 === 0) {
        return "Even";
    } else {
        return "Odd";
    }
}

// Test cases
console.log(checkEvenOrOdd(4));   // Even
console.log(checkEvenOrOdd(7));   // Odd
console.log(checkEvenOrOdd(0));   // Even
console.log(checkEvenOrOdd(-3));  // Odd