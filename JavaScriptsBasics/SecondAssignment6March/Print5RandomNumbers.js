//create function to print a random 5-digit number
console.log("Printing 5 random 5-digit numbers:");
function random5DigitNumbers() {
    for (let i = 0; i < 5; i++) {
        let randomNum = Math.floor(10000 + Math.random() * 90000);
        console.log(randomNum);
    }
}

// Call the function to print the random numbers
random5DigitNumbers();