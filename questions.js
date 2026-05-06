1; // let arr = ["apple", "banana", "watermalon", "orange", "mango"];
// console.log(arr.pop());

// let arr = ["apple", "banana", "watermalon", "orange", "mango"];
// console.log(arr[0]);

2; // let colors = ["red", "blue", "green"];
// colors.splice(1, 1, "yellow");
// console.log(colors);

3; // let numbers = [10, 20, 30];
// numbers.splice(0, 1);
// numbers.push(40);
// console.log(numbers);

4; // let animals = ["cat", "dog", "elephant", "lion"];
// console.log(animals.length);

5; // let fruits = ["apple", "banana", "mango"];
// if (fruits.includes("banana")) {
//     console.log("yes")
// }else {
//     console.log("No")
// }

// let fruits = ["apple", "banana", "mango"];
// for (i=0; i<fruits.length; i++) {
//     if (fruits[i] == "banana") {
//         console.log("yes")
// else{
//     console.log("No")
// }
//     }
// }

6; // let a = [1, 2, 3];
// let b = [4, 5, 6];
// console.log(a.concat(b))

// let a = [1, 2, 3];
// let b = [4, 5, 6];
// console.log([...a, ...b])

7; // let arr = [1, 2, 3, 4];
// arr.splice(0, 4)
// console.log(arr)

// let arr = [1, 2, 3, 4];
// for (i=0; arr.length != 0; i++) {
//     arr.pop()
// }
// console.log(arr)

// let arr = [1, 2, 3, 4];
// for (i=0; arr.length > 0; i++) {
//     arr.shift()
// }
// console.log(arr)

// let arr = [1, 2, 3, 4];
// res = [];
// for (i=0; arr.length != 0; i++) {
//     res.push(arr.shift())
// }
// console.log(arr)

// -------------Array------------------- //

1; // let numbers = [5, 10, 15, 20];
// sum = 0;
// for (i=0; i<numbers.length; i++){
//         sum += numbers[i]
// }
// console.log(sum)

2; // let numbers = [1, 4, 7, 8, 13];
// let evenNum = 0;
// for (i = 0; i<numbers.length; i++) {
//     if (numbers[i] % 2 == 0) {
//   evenNum++;
//     }
// }
// console.log(evenNum);

let numbers = [12, 45, 7, 89, 23];
let largest = numbers[0];
let secondLargest = numbers[1];
for (i = 0; i < numbers.length; i++) {
  if (numbers[i] > largest) {
    numbers[i] = largest;
    largest = secondLargest;
  }
}
console.log(secondLargest);

// 1.  Write a function that takes a number and a callback, then passes the number to the callback.
//     const func1 = (number, callback) => {
//     console.log(callback(number))
// }
// func1(3, x => x*5)

// 2.  Create a function greet(name, callback) that prints the name and then calls the callback.
// const greet = (name, callback) => {
//     console.log(name)
//     callback(name)
// }
// greet("Shabnam", (x) => {
//     console.log(`Hello ${x}`)
// })

// 3.  Write a callback function that doubles a number, and pass it into another function.
// function callback(number) {
//    return number * 2
// }
// function num2(num, callback) {
//     console.log(callback(num))
// }
// num2(5, callback)

// 4.  Create a function that takes two numbers and a callback to perform an operation (add, subtract, etc.).
// const addition = (a, b) => {
//     return a + b
// }
// const subtraction = (a, b) => {
//     return a - b
// }
// const twoFunc = (a, b, callback) => {
//     return callback(a, b)
// }
// twoFunc(2, 4, subtraction)

// 5.  Simulate a delay using setTimeout and call a callback after 2 seconds.
// const delay = (callback) => {
//     setTimeout(() => {
//         callback("Hello World")
//     }, 2000)
// }
// delay((msg) => {
//     console.log(msg)
// })

// 6.  Create a function greet that takes a name and a callback function.
// const sayHello = (msg) => {
//     return msg
// }
// const greet = (name, callback) => {
//     return callback(`Hello, ${name}!`)
// }
// console.log(greet("Shabnam", sayHello))

// 7.  Create a function processNumber that takes a number and a callback.
// const process = (num) => {
//     if(num%2 == 0) {
//         console.log("Even number")
//     }else {
//         console.log("Odd number")
//     }
// }
// const processNumber = (number, callback) => {
//     return callback(number)
// }
// processNumber(6, process)

// 8.  Create a function calculate that takes: two numbers, a callback function
// const addition = (a, b) => {
//     return a + b
// }
// const subtraction = (a, b) => {
//     return a - b
// }
// const calculate = (num1, num2, callback) => {
//     return callback(num1, num2)
// }
// calculate(3, 5, subtraction)

// 9.  Create a function processArray that takes: an array, a callback
const processArray = (array, callback) => {};

// const calc = (result) => {
//     console.log(result)
// }
// const calculateThat = (a, b, callback) => {
//     callback(a + b)
//     console.log("calculation done")
// }
// calculateThat(10, 20, calc)

// function doTask(name, callback) {
//     console.log(name + " started");
//     callback();
//     console.log(name + " finished");
// }

// function myCallback() {
//     console.log("callback running");
// }

// doTask("Task A", myCallback);

// doTask("Task B", myCallback);

// function repeat(string, number, callback) {
//     for(i=1; i<=number; i++) {
//         callback(string)

//     }
// }
// function printTimes(string) {
//     console.log(string)
// }
// repeat("Hello", 3, printTimes)
