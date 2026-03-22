console.log ("Calculating the sum and average of numbers from 1 to N:")
let N = 10; // can change N to any number
let sum = 0;

for (let i = 1; i <= N; i++) {
    sum += i;
}

let average = sum / N;

console.log("Sum of numbers from 1 to", N, "is:", sum);
console.log("Average of numbers from 1 to", N, "is:", average);

console.log("Calculating the sum of even numbers from 1 to 100:")
let evenSum = 0;
for (let i = 2; i <= 100; i += 2) {
    evenSum += i;
}
console.log("Sum of even numbers from 1 to 100 is:", evenSum);