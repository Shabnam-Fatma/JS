// The call stack is JavaScript's to-do list.
// Every time a function is called, it gets added to the top.
// When it finishes, it gets removed.

// JavaScript can only do one thing at a time — it always works on whatever is at the top of the stack.

function c() {
  console.log("C running");
}
function b() {
  c();
}
function a() {
  b();
}
// a();
// Here is what the call stack looks like step by step:
// ```
// a() is called
//     → stack: [a]

// a calls b()
//     → stack: [a, b]

// b calls c()
//     → stack: [a, b, c]

// c finishes
//     → stack: [a, b]

// b finishes
//     → stack: [a]

// a finishes
//     → stack: []   ← empty, program done

// ------------------------------------------------------------------------------------------------------------------------------------------------------

// ## Three rules to memorise
// ```
// 1. Function called  → pushed ON TOP of stack
// 2. Function returns → popped OFF the stack
// 3. JS only runs whatever is on TOP right now
function three() {
  console.log("three");
}
function two() {
  three();
  console.log("two");
}
function one() {
  two();
  console.log("one");
}
// one();
// stack[one, two, three] This is called LIFO — Last In, First Out.
// console: "three", "two", "one"

function multiply(a, b) {
  return a * b; //funcMultiply => 16
}
function square(n) {
  return multiply(n, n);
}
function printSquare(n) {
  const result = square(n);
  console.log(result);
}
// printSquare(4);

// stack = []
// output: 16

// ------------------------------------------------------------------------------------------------------------------------------------------------------
// ### STACK OVERFLOW ###

function explode() {
  return explode();
}
// explode();

// What happens to the stack?
// stack[explode,explode,explode,explode,....]
// Does this ever finish?
// no it runs infinite
// What error does JavaScript throw?
// RangeError: Maximum call stack size exceeded

// When does this happen in real code?
function countdown(n) {
  console.log(n);
  countdown(n - 1);
}
// countdown(10) // we forgot the base case.

console.log("start");

function first() {
  console.log("first");
  second();
}
function second() {
  console.log("second");
}
console.log("middle");
first();
console.log("end"); //  it runs and disappears instantly
//  it does not wait on the stack

// Exact output in order
// What the stack looks like when second is running [first, second]
// output : start, middle, first, second, end

// Only functions that call other functions stay on the stack long enough to matter.
// Pure one-liners push, execute, and pop in the same moment.

// Line A
console.log("hello");

// Line B
function greet() {
  console.log("hello");
}
greet();
// Line A — console.log("hello") pushes onto the stack, logs, pops. Done in one instant. Nothing waits.
// Line B — greet() pushes onto the stack, then inside it console.log pushes and pops,
// then greet finishes and pops. It stays long enough for its inner code to run.
