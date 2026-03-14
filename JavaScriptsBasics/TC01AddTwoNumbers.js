//Adding two Numbers
const num1 = 5;
const num2 = 10;
const sum = num1 + num2;
console.log(`The sum of ${num1} and ${num2} is ${sum}`);
console.log("Adding numbers using function");
function operationOnTwoNumbers() //function declaration
{
    var num1 = 5;
    var num2 = 10;
    var sum = num1 + num2;
    console.log(`The sum of ${num1} and ${num2} is ${sum}`);
}

operationOnTwoNumbers(); //function call

function printTheNumber()
{

}
var demo
//Var
//1.BLOCK SCOPE- {}
//2.Can be re-declared
//3.Can be re-assigned
//Let
//1.BLOCK SCOPE- {}
//2.Cannot be re-declared
//3.Can be re-assigned
//Const
//1.BLOCK SCOPE- {}
//2.Cannot be re-declared
//3.Cannot be re-assigned
let age = 25;
//difference between let and var
//1. Scope: var is function-scoped, while let is block-scoped. This means that variables declared 
// with var are accessible throughout the entire function, while variables declared with let are 
// only accessible within the block they are defined in (e.g., inside a loop or an if statement).
//2. Re-declaration: var allows re-declaration of the same variable within the same scope, which 
// can lead to unintended consequences. On the other hand, let does not allow re-declaration of the 

// same variable within the same scope, which helps prevent accidental overwriting of variables.
//let age = 30; //Error: Identifier 'age' has already been declared (re-declaration is not allowed)
age = 30; //Re-assignment is allowed
console.log("Using let keyword");
console.log(`The age is ${age}`);
if (true) {
    let city = "New York";
    console.log(`The city is ${city}`);
    let demo = 5;
    console.log(demo);
}
console.log(demo);
