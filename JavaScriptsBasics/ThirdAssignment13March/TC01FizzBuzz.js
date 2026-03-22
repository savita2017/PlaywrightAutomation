console.log("Printing numbers from 1 to 100 with Fizz when divisible by 3, Buzz when divisible by 5, and FizzBuzz when divisible by both:");

for (let i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    } else if (i % 3 === 0) {
        console.log("Fizz");
    } else if (i % 5 === 0) {
        console.log("Buzz");
    } 
    else {
        console.log(i);
    }
}
console.log("Printing even numbers from 1 to 50:");
for (let i = 2; i <= 50; i += 2) {
    console.log(i);
}
console.log("Printing numbers from 1 to N but skips numbers divisible  by 4:");
const N = 100; // change this value as needed
for (let i = 1; i <= N; i++) {
    if (i % 4 !== 0) {
        console.log(i);
    }
}