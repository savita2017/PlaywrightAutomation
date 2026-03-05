// Method 1: Using a temporary variable
let a = 5;
let b = 10;

let temp = a;
a = b;
b = temp;

console.log("a =", a, "b =", b); // a = 10 b = 5

// Method 2: Without a temporary variable (destructuring)
let x = 5;
let y = 10;

[x, y] = [y, x];

console.log("x =", x, "y =", y); // x = 10 y = 5