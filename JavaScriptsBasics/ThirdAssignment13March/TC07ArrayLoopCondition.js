//program to find the largest number in an array.
const num = [15, 42, 8, 23, 50, 33, 9];

let largest = num[0];

for (let i = 1; i < num.length; i++) {
    if (num[i] > largest) {
        largest = num[i];
    }
}

console.log("Largest number:", largest);

//program to count how many numbers in an array are even and odd.
let evenCount = 0;
let oddCount = 0;

for (let i = 0; i < num.length; i++) {
    if (num[i] % 2 === 0) {
        evenCount++;
    } else {
        oddCount++;
    }
}

console.log("Even numbers count:", evenCount);
console.log("Odd numbers count:", oddCount);

//program to find all numbers greater than 50 in an array.
var numbers = [15, 42, 8, 23, 50, 33, 9,62, 75, 88];
console.log("Numbers greater than 50:");
for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > 50) {
        console.log(numbers[i]);
    }
}                       