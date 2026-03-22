/*program that prints numbers from 1 to 50, but replaces:

multiples of 2 with "Two"

multiples of 3 with "Three"

multiples of both with "TwoThree"*/
console.log("Printing numbers from 1 to 50 with Two when divisible by 2, Three when divisible by 3, and TwoThree when divisible by both:");
for (let i = 1; i <= 50; i++) {
    if (i % 2 === 0 && i % 3 === 0) {
        console.log("TwoThree");
    } else if (i % 2 === 0) {
        console.log("Two");
    } else if (i % 3 === 0) {
        console.log("Three");
    } else {
        console.log(i);
    }
}

//program to check whether a number is an Armstrong number.
console
function isArmstrong(num) {
    let sum = 0;
    let temp = num;
    const digits = num.toString().length;

    while (temp > 0) {
        const digit = temp % 10;
        sum += Math.pow(digit, digits);
        temp = Math.floor(temp / 10);
    }

    return sum === num;
}

const numberToCheck = 153; // change this number to check for different numbers
if (isArmstrong(numberToCheck)) {
    console.log(numberToCheck + " is an Armstrong number.");
} else {
    console.log(numberToCheck + " is not an Armstrong number.");
}   

//program that counts how many vowels are present in a string using loops and conditions.
function countVowels(str) {
    let count = 0;
    const vowels = "aeiouAEIOU";
    for (let i = 0; i < str.length; i++) {
        if (vowels.includes(str[i])) {
            count++;
        }
    }
    return count;
}

const inputString = "Hello, World!";
console.log("Number of vowels in '" + inputString + "': " + countVowels(inputString));  