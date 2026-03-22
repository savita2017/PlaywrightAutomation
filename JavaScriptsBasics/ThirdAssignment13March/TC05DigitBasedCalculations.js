// Function to count the number of digits in a given number
function countDigits(number) {
    // Convert to string and remove negative sign if present
    const digitCount = Math.abs(number).toString().length;
    return digitCount;
}

// Test cases
console.log(countDigits(12345));      // Output: 5
console.log(countDigits(-9876));      // Output: 4
console.log(countDigits(0));          // Output: 1
console.log(countDigits(100));        // Output: 3

//Program to reverse a number using a loop
console
function reverseNumber(num) {
    let reversed = 0;
    let number = Math.abs(num); // Handle negative numbers

    while (number > 0) {
        const digit = number % 10; // Get the last digit
        reversed = reversed * 10 + digit; // Append the digit to the reversed number
        number = Math.floor(number / 10); // Remove the last digit
    }

    return num < 0 ? -reversed : reversed; // Return negative if original number was negative
}

// Test cases
console.log(reverseNumber(12345));   // Output: 54321
console.log(reverseNumber(-9876));   // Output: -6789
console.log(reverseNumber(0));       // Output: 0
console.log(reverseNumber(100));     // Output: 1   

//Program to check if a number is a palindrome using a loop
console.log("Checking if a number is a palindrome using a loop");
function isPalindrome(num) {
    const strNum = Math.abs(num).toString(); // Handle negative numbers
    const reversedStrNum = strNum.split('').reverse().join('');
    return strNum === reversedStrNum;
}

// Test cases
console.log(isPalindrome(12321));   // Output: true
console.log(isPalindrome(-12321));  // Output: true (ignoring negative sign)
console.log(isPalindrome(12345));   // Output: false
console.log(isPalindrome(0));       // Output: true
console.log(isPalindrome(1001));    // Output: true