// A closure is when a function remembers the variables from where it was created
// — even after that outer function has finished running.

function outer() {
  const name = "Shabnam";

  function inner() {
    console.log(name);
  }
  return inner;
}
const myFunc = outer();
// myFunc()
// console.log(outer());

// outer() finishes
//   → normally name gets deleted
//   → BUT inner still references name
//   → AND inner is stored in myFunc
//   → AND myFunc is still alive
//   → SO name stays alive too

// Without closure:
//   function runs → workspace created → function returns → workspace deleted

// With closure:
//   function runs → workspace created → function returns
//   → inner function was returned and is still alive
//   → inner function still holds reference to outer variables
//   → garbage collector sees the reference → keeps the variables alive
//   → workspace partially survives — only the parts still being used

function outer() {
  let count = 0; // count is in outer's scope

  function inner() {
    count++; // inner was WRITTEN inside outer
    console.log(count); // so inner can see count — lexical scope
  }

  return inner;
}

// inner was written inside outer.
// So by lexical scope rules — inner can always see outer's variables.
// Even after outer returns. Even when inner is called from somewhere completely different.

// Lexical scope  → a function sees variables from where it was WRITTEN
// Closure        → those variables stay alive even after the outer function is gone

const fn = outer();
fn(); //1
fn(); //
fn();

// Lexical means — where you WROTE the code
// Lexical is just a fancy word for the location in the code where something is written.
// JavaScript decides scope based on where you wrote the function — not where you call it.
// Lexical = physical location in your code file

// The rule - A function can see variables from where it was WRITTEN — not from where it is CALLED.

// The scope chain — how JavaScript looks up variables
// When a function needs a variable — it searches in this order:
// 1. Look inside itself first
// 2. Not found? Look in the outer function where it was written
// 3. Not found? Look in the outer outer function
// 4. Not found? Look at the global level
// 5. Not found anywhere? ReferenceError
// This chain of looking outward is called the scope chain.

let a = "global";

function outer() {
  let b = "outer";

  function inner() {
    let c = "inner";

    console.log(c); // looks in inner → found ✅
    console.log(b); // looks in inner → not found
    // looks in outer → found ✅
    console.log(a); // looks in inner → not found
    // looks in outer → not found
    // looks in global → found ✅
  }

  inner();
}

outer();

function outer() {
  let count = 0;

  function inner() {
    count++;
    console.log(count);
  }

  return inner;
}

const fn1 = outer();
const fn2 = outer();
fn1(); //1
fn1(); //2
fn2();

// count++ remembers the value because count lives in outer's scope — and inner holds onto that scope via closure. Every call to fn1() is using the same count. Same variable. Same memory location.
// fn1() called  →  finds count in closure  →  increments it  →  saves it back
// fn1() called  →  finds count in closure  →  increments it  →  saves it back
// fn1() called  →  finds count in closure  →  increments it  →  saves it back
// It is the same count every time. Not a copy. Not a fresh one. The actual variable — kept alive by the closure.

// One sentence to lock it in forever

// A closure remembers the variable itself — not just its value at one point in time.

// So when count changes — the closure sees the new value next time. Always live. Always current.

// -------------------------------------------------------------------------------------------------------------------------------------------------
// -------------------------------------------------------------------------------------------------------------------------------------------------

// Q1: makeCounter() returns an object with 3 functions:
//   increment → adds 1 to count
//   decrement → subtracts 1 from count
//   getCount  → returns current count

function makeCounter() {
  let count = 0;
  function increment() {
    count++;
  }
  function decrement() {
    count--;
  }
  function getCount() {
    return count;
  }
  return {
    increment,
    decrement,
    getCount,
  };
}
const counter = makeCounter();
counter.increment();
counter.increment();
counter.increment();
counter.decrement();
console.log(counter.getCount());

// problem 2- give output

function multiplier(x) {
  return function (y) {
    return x * y;
  };
}

const double = multiplier(2);
const triple = multiplier(3);

console.log(double(5));
console.log(triple(5));
console.log(double(10));
// 10
// 15
// 20

// What you just saw without realising it
// This pattern has a name — function factory. You called multiplier twice with different values and got two completely separate functions — each remembering their own x.
// This is used everywhere in real code — especially in React for event handlers.


// Garbeg collection
// lexical scope
// Execution Context
// workspace
// function factory
