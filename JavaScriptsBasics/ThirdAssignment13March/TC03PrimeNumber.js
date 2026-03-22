//Conditional Logics § Loops
// Function to check if a number is prime
function isPrime(num) {
    if (num <= 1) return false;
    if (num <= 3) return true;
    if (num % 2 === 0 || num % 3 === 0) return false;
    
    for (let i = 5; i * i <= num; i += 6) {
        if (num % i === 0 || num % (i + 2) === 0) return false;
    }
    return true;
}

// Print all prime numbers from 1 to 100
console.log("Prime numbers from 1 to 100:");
for (let i = 1; i <= 100; i++) {
    if (isPrime(i)) {
        console.log(i);
    }
}

//Print and count how many numbers between 1 to 200 divisible by 7
console.log("Numbers from 1 to 200 that are divisible by 7:");
let count = 0;
for (let i = 1; i <= 200; i++) {
    if (i % 7 === 0) {
        console.log(i);
        count++;
    }
}
console.log("Total numbers between 1 and 200 that are divisible by 7:", count);     