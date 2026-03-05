function fibonacciSeries(n) {
    let fib = [0, 1];
    for (let i = 2; i < n; i++) {
        fib[i] = fib[i - 1] + fib[i - 2];
    }
    return fib.slice(0, n);
}

// Example usage:
const N = 10; // Change this value to print more or fewer terms
console.log(fibonacciSeries(N));