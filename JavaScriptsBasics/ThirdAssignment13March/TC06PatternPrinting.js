//Program to print a pattern of stars using nested loops which is right angled triangle
console.log("Printing a pattern of stars using nested loops which is right angled triangle");
function printRightAngledTriangle(rows) {
    for (let i = 1; i <= rows; i++) {
        let pattern = '';
        for (let j = 1; j <= i; j++) {
            pattern += '* ';
        }
        console.log(pattern);
    }
}

// Test case
printRightAngledTriangle(5);

// Program to print a pattern of stars using nested loops which is an inverted right angled triangle
console.log("Printing a pattern of stars using nested loops which is an inverted right angled triangle");
function printInvertedRightAngledTriangle(rows) {
    for (let i = rows; i >= 1; i--) {
        let pattern = '';
        for (let j = 1; j <= i; j++) {
            pattern += '* ';
        }
        console.log(pattern);
    }
}

// Test case
printInvertedRightAngledTriangle(5);

// Program to print a pattern of stars using nested loops which is a pyramid
/*console.log("Printing a pattern of stars using nested loops which is a pyramid");
function printPyramid(rows) {
    for (let i = 1; i <= rows; i++) {
        let pattern = ' '.repeat(rows - i) + '* '.repeat(i);
        console.log(pattern);
    }
}

// Test case
printPyramid(5); */   
// Program to print a pattern of right angeled triangle using number from 1 to 5
console.log("Printing a pattern of right angled triangle using number from 1 to 5");
function printNumberRightAngledTriangle(rows) {
    for (let i = 1; i <= rows; i++) {
        let pattern = '';
        for (let j = 1; j <= i; j++) {
            pattern += j + ' ';
        }
        console.log(pattern);
    }
}

// Test case
printNumberRightAngledTriangle(5);       