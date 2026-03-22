//create fuction to print first 20 Fibonacci numbers
console.log("Printing First 20 Fibonacci numbers:");
function first20FibonacciNumbers() {
    let a = 0, b = 1, count = 0;
    while (count < 20) {
        console.log(a);
        let temp = a;
        a = b;
        b = temp + b;
        count++;
    }
}

// Call the function to print the Fibonacci numbers
first20FibonacciNumbers();