// Variables ----- 1

/* a.
var x = "Shabnam";
can be redeclaired and reassign

let y = 20;
can not be redeclaired but can be reassigned

const z = true;
can't be redeclaired and reassigned

b.
global scope
defined outside of a function and last the entire programme

local scope
defines inside functions or blocks and works only within them */

// Data Types ----- 2

/* a.
Primitive data types
contains sigle values

string - a textual data written insiade "" or ''
number - any number
boolean - true / false
null - empty value
undefined - empty value or the value is not assigned yet
symbol (ES6) - unique identifier
bigint - stores big numbers as js can't handle more than 15 digits

b.
Reference Types
contains complex values

object - stores data in key value pairs,
let person = {
    name: "Shabnam",
    age: 21,
};
console.log(person.name);
console.log(person["age"]);
access using - dot notation, bracket notation

array - used to store multiple value in a variable, can store different data types in a single array, written inside [], index starts from 0
let arr = [1, "Shabnam", true];
console.log(arr[0]);
access using - Index no

function - A block of code that performs a specific task
function sum(a, b) {
    return a + b
}
console.log(sum(2, 6))
*/

// Operators ----- 3

/* a.
Arithmetic Operators: +, -, *, /, %, ** (performs mathematical calculation)

addition - add numbers - also works for string concatenation
let a = 5;
let b = 2;
console.log(a + b);

subtraction - subtract numbers
let a = 5;
let b = 2;
console.log(a - b);

multiplication - multiply numbers
let a = 5;
let b = 2;
console.log(a * b);

division - divide numbers
let a = 5;
let b = 2;
console.log(a / b);

modulus - returns reminder after division
let a = 5;
let b = 2;
console.log(a % b);

exponentiation - calculate power
let a = 5;
console.log(a ** 3);
*/

/* b.
Assignment Operators: =, +=, -=, *=, /=, %= (Assigns values to variable)

simple assignment - assign a value to a variable
let x = 10;
console.log(x);

addtion assignment - adds a value to a variable and assigns the result back
let x = 4;
x += 5;
console.log(x);

subtraction assignment - subtracts a value and assigns a variable
let x = 10;
x -= 4;
console.log(x);

multiplication assignment - multiplies and assigns the result
let x = 6;
x *= 7;
console.log(x);

division assignment - divides and assigns the result
let x = 7;
x %= 3;
console.log(x);

modulus assignment - gets reminder and assigns the value
let x = 4;
x %= 2;
console.log(x);
*/

/*
c.
Comparison Operators: ==, ===, !=, !==, >, <, >=, <= (compares two values and returns true or false)

loose equality - checks values only not data type
let a = 5;
let b = "5";
console.log(a == b);

strict equality -  checks value and data type
let a = 3;
let b = 3;
console.log(a === b);

loose not equal - checks values only not data type
let a = 5;
let b = "5";
console.log(a != b);

strict not equal -  checks value and data type
let a = 3;
let b = "3";
console.log(a !== b);

Greater Than - check if the value is bigger than other 
console.log(10 > 5);

Less Than - check if the value is smaller than other 
console.log(3 < 8);

Greater Than or Equal - check if the value is bigger than or equal to other 
console.log(5 >= 5); 

Less Than or Equal - check if the value is less than than or equal to other
console.log(4 <= 6);
*/

/* d.
Logical Operators: &&, ||, ! (used to combine conditions)

&& - AND - true only if both conditions are true
let age = 20 ;
console.log(age >18 && age < 25);

|| - OR - true if only one condition are true
let age = 20 ;
console.log(age >18 || age < 30);

! - NOT - Reverse
let came = true ;
console.log(!came);
*/

/* e.
Unary Operators: ++, --, typeof, delete (works on one operand)

++ Increament - increase value by 1
let x = 5;
x++;
console.log(x);

-- Decreament - decrease value by 1
let x = 4;
x--;
console.log(x);

typeof - return data type 
let name = "S";
console.log(typeof name);

delete - removes object property
let user = {
name: "shabnam", 
age: 20
};
delete user.age
console.log(user);
*/

/* f.
Ternary Operator: condition ? expr1 : expr2 (short form of if-else)

let age = 20;
let res = age >= 18 ? "Adult" : "Minor";
console.log(res)
*/

// Conditionals ----- 4

/* a. - if, else, else if - allow your program to run different blocks of code based on conditions
if (condition1) {
   // runs if condition1 is true
} else if (condition2) {
   // runs if condition2 is true
} else {
   // runs if none are true
}

b. - switch statement - if there is multiple possible result of an single variable
let grade = "f".toUpperCase();
switch(grade) {
    case "A":
        console.log("Excellent");
        break;
    case "B":
        console.log("Good");
        break;
    case "C":
        console.log("Average");
        break;
    case "D":
        console.log("needs Improvement");
        break;
    case "F":
        console.log("Fail");
        break;
    default:
        console.log("INVALID Grade");
}
*/

// Loops ----- 5

/* Loops are used to repeat a block of code multiple times
a. - for loop - when we know how many times the loop will run
for (let i = 1; i <= 5; i++) {
    console.log(i);
}

b. - while loop - runs as long as the condition is true
let i = 1;
while (i <= 5) {
    console.log(i);
    i++;
}
-> Use when the number of iterations is not fixed.

c. - do...while loop - runs the code at least once , even if the condition is false
let i = 1;
do {
    console.log(i);
    i++;
} while (i <= 5);
-> Executes first, checks condition later.

d. - for...in loop (for objects) - Used to iterate over object properties (keys).
let student = {
    name: "Shabnam",
    age: 20,
    course: "BSc"
};
for (let key in student) {
    console.log(key + " : " + student[key]);
}
    

e. - for...of loop (for arrays and iterables) - Used to get values directly from arrays or iterables.
let numbers = [10, 20, 30, 40];
for (let value of numbers) {
    console.log(value);
}
*/

// Functions ----- 6
// a block of code that performs a specific task and instead of writing a code multiple times we just write it once and use it whenever needed
/*
a. Function declaration - A function declaration defines a named function using the function keyword.
function greet(name) {
console.log("Hello" + name);
}
greet("Shabnam");

b. Function expression - when we store a function in a variable
let greet = function(name) {
    console.log("Hello " + name);
};
greet("Shabnam");

c. Arrow functions (=>) - introduced in ES6 and has a shorter writing syntax
let greet = (name) => {
    console.log("Hello" + name);
    }
    greet("Shabnam")
*/
