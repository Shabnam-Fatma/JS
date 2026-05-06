// What is a callback ?
// A function you pass into another function as an argument.
// Who calls it?
// The main function that received it.
// Why use it?
// When the same task needs to do different things for different people.
// If you find yourself writing the same function 3 times with one thing changed — you need a callback.

// How to spot it?
// Look at the arguments being passed. If one of them is a function — that is the callback.
// The function receiving the callback does not know or care what the callback does. It just calls it.

// Main function
const makeChai = (callback) => {
  console.log("Chai is ready");
  callback();
};

// Callback 1 — drink it
const drinking = () => {
  console.log("Drinking Chai");
};

// Callback 2 — pack it
const packing = () => {
  console.log("Packing Chai");
};

// Callback 3 — sell it
const selling = () => {
  console.log("Selling Chai");
};

// makeChai(drinking)
// makeChai(packing)
// makeChai(selling)

// makeChai never changed. Not one line inside it was touched.
// But it did 3 completely different things because the callback changed.
// That is the entire power of callbacks. The function stays the same. The behaviour is flexible.

// "Does makeChai know what happens after the chai is ready?"
// No. It has no idea. It just calls whatever you hand it. The caller decides the behaviour. The function stays reusable.

// -------------------------------------------------------------------------------------------------------------------------------------------------------->

// ### Problem 1 — basic
// Write a function `greetUser` that takes a `name` and a `callback`. It should log `"Finding user..."` then call the callback with the name.
// Call it with a callback that logs `"Welcome, [name]!"`.
// **Expected output:**
// ```
// Finding user...
// Welcome, Siddiquah!

function greetUser(name, callback) {
  console.log("Finding user...");
  callback(name);
}
function wel(name) {
  console.log(`Welcome, ${name}!`);
}
// greetUser("Shabnam", wel);

// ### Problem 2 — swap test
// Write one function processOrder that takes item and callback. It logs "Processing: [item]" then calls the callback with the item.
// Call it three times with three different callbacks:
// First call → logs "[item] is being packed"
// Second call → logs "[item] is out for delivery"
// Third call → logs "[item] has been delivered"
function processOrder(item, callback) {
  console.log("Processing: " + item);
  callback(item);
}
function packed(item) {
  console.log(item + " is being packed");
}
function delivery(item) {
  console.log(item + " is out for delivery");
}
function delivered(item) {
  console.log(item + " has been delivered");
}
// processOrder("Bag", packed)
// processOrder("Bag", delivery)
// processOrder("Bag", delivered)

// Problem 3 — spot the bug
// This code has a bug. Find it and fix it. Do not run it — read it.
function timer(seconds, callback) {
  console.log("Timer set for " + seconds + " seconds");
  callback;
}

// timer(5, function() {
//     console.log("Time is up!");
// });
// What is wrong? What is the output right now? What should the output be?
// callback is not being called
// current output : Timer set for 5 seconds
// output should be! : Timer set for 5 seconds
// Time is up!

// ### Problem 4 — when to use
// Look at this code. No callbacks are used. Rewrite it using a callback so the function is reusable.
// She should rewrite makeTea to accept a callback, then call it three times — once serving to a guest, once packing to go, once throwing it away (chai got cold).

// function makeTea() {
//     console.log("Tea is ready");
//     console.log("Serving tea to guest");
// }

function makeTea(callback) {
  console.log("Tea is ready");
  callback();
}
function serving() {
  console.log("serving to a guest");
}
function pack() {
  console.log("packing to go");
}
function throwing() {
  console.log("throwing it away");
}
// makeTea(serving)
// makeTea(pack)
// makeTea(throwing)

// ### Problem 5 — predict the output
// No running. Read and write the exact output.

function doFirst(callback) {
  console.log("A");
  callback();
  console.log("C");
}
function middle() {
  console.log("B");
}
// doFirst(middle);
// console.log("D");
// Output:
//A
//B
//C
//D

// ### Problem 6 — hard
// Write a function `filterItems` that takes an array and a callback.
// It should loop through the array and call the callback on each item.
// If the callback returns `true`, add the item to a result array. Return the result array at the end.
// Call it with `[1, 2, 3, 4, 5, 6]` and a callback that returns `true` only for even numbers.
// Log the result.
// Expected output:
// [2, 4, 6]
const filterItems = (array, callback) => {
  let resultArr = [];
  for (i = 0; i <= array.length; i++) {
    if (callback(array[i]) === true) {
      resultArr.push(array[i]);
    }
  }
  return resultArr;
};
const check = (n) => {
  if (n % 2 == 0) {
    return true;
  } else {
    return false;
  }
};
// console.log(filterItems([1, 2, 3, 4, 5, 6], check))

// Situation 1 ->
function addNumbers(a, b) {
  return a + b;
}

// Situation 2
function sendEmail(to, subject, onSuccess, onFailure) {
  // sends email...
}
// yes it has callback | onSuccess & onFailure are callbacks cause both are going to do solve tasks

// Situation 3
function printName(name) {
  console.log(name);
}

// Situation 4
function loadImage(url, onLoaded, onError) {
  // loads image...
}

// If it takes time OR if different callers need different behaviour after — use a callback.
