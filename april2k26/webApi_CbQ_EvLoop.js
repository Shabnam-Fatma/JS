// Web APIs + Callback Queue + Event Loop
// 1. Call Stack     — where JS runs your code
// 2. Web APIs       — browser handles timers, events, fetch
// 3. Callback Queue — waiting room for callbacks
// 4. Event Loop     — the traffic controller

// JS engine         → one thread, runs your code
// Web APIs          → browser handles async work in background
// Callback Queue    → where Web API results wait
// Event Loop        → connects them all together

// setTimeout is not handled by JavaScript. It is handed off to the Web API.

// EVENT LOOP - The event loop watches the call stack. When the stack is empty,
// it takes the first callback from the queue and pushes it onto the stack.

// The most important rule
// The callback queue never interrupts the call stack. It waits.
// Even if setTimeout is 0ms — it still waits for the stack to be empty.

// Microtask queue   → Promises, queueMicrotask()   ← higher priority
// Callback queue    → setTimeout, setInterval       ← lower priority

// Event loop rule:
//   1. Run everything on the call stack
//   2. Clear the ENTIRE microtask queue
//   3. Take ONE item from callback queue
//   4. Repeat

//                     ┌─────────────┐
//                     │  Call Stack │ ← JS runs code here
//                     └──────┬──────┘
//                            │ hands off async work
//                     ┌──────▼──────┐
//                     │   Web APIs  │ ← browser handles timer, fetch, events
//                     └──────┬──────┘
//                            │ when done, sends to queue
//           ┌────────────────┴────────────────┐
//           │                                 │
//    ┌──────▼──────┐                  ┌───────▼──────┐
//    │  Microtask  │ ← Promises       │   Callback   │ ← setTimeout
//    │    Queue    │   higher priority│    Queue     │   lower priority
//    └──────┬──────┘                  └───────┬──────┘
//           │                                 │
//           └────────────┬────────────────────┘
//                 ┌──────▼──────┐
//                 │ Event Loop  │ ← checks stack empty → pulls from queue
//                 └─────────────┘

// DIFFERENCE BETWEEN MICROTASK AND CALLBACK QUEUE
// Microtask queue → Promises, queueMicrotask()
//                   cleared entirely after every task
//                   higher priority

// Callback queue  → setTimeout, setInterval, DOM events
//                   one item taken at a time
//                   lower priority
// ------------------------------------------------------------------------------------------------------------

console.log("A");
setTimeout(function () {
  console.log("B");
}, 1000);
console.log("C");

// step 1:
//      console.log("A") pushed to callstack → logs "A" → popped from call stack immediately
//      stack: []
// step 2:
//      setTimeout() pushed onto stack
//      JS hands the timer + callback to the Web API
//      setTimeout() popped off the stack immediately
//      stack: []
// step 3:
//      console.log("C") pushed → logs "C" → popped
//      stack: []
// step 4:
//      1sec passes inside web api
//      Web API moves the callback to the Callback Queue
//      queue: [function(){ console.log("B") }]
// stack 5:
//      Event Loop checks — is the call stack empty? YES
//      Event Loop check the queue - moves callback from callback queue to call stack
//      console.log("B") runs → logs "B"
//      stack: []
//      queue: []

// OUTPUT
// A ← sync, runs immediately
// C ← sync, runs immediately
// B ← async, runs after 1 sec

console.log("start");
setTimeout(function () {
  console.log("timeout 1");
}, 2000);
setTimeout(function () {
  console.log("timeout 2");
}, 0);
console.log("end");

console.log("1");

setTimeout(function () {
  console.log("2");
  setTimeout(function () {
    console.log("3");
  }, 1000);
}, 1000);

console.log("4");

// console.log("1")        → logs "1"
// outer setTimeout        → handed to Web API
// console.log("4")        → logs "4"
// stack empty

// --- 1000ms passes ---

// outer callback runs     → logs "2"
//   inner setTimeout registered → handed to Web API
// stack empty

// --- another 1000ms passes ---

// inner callback runs     → logs "3"

// Exact output in order
// 1
// 4
// 2
// 3

// What is different about this one compared to Problem 1?
// it is a nested callback function

// When does the "3" callback get registered — at the start or later?
// later

// ------------------------------------------------------------------------------------------------------------

//                                 QUEUE
//     ______________________________|_____________________________
//     |                                                          |
// callback queue(lower priority)             microtask queue(higher priority)
//     |                                                       |
// callbacks                                                Promises

// EVENT LOOP
// The event loop always clears microtasks first before touching the callback queue.

// check call stack ---------
//                          |
//                          | yes empty
//                          |
// check microtask queue<----
// |
// | yes empty
// |
// --------------> check callback queue

console.log("start");
setTimeout(function () {
  console.log("setTimeout");
}, 0);
Promise.resolve().then(function () {
  console.log("promise");
});
console.log("end");

// console.log("start")     → sync → logs "start"
// setTimeout(fn, 0)        → Web API → callback goes to CALLBACK QUEUE
// Promise.resolve().then() → microtask → goes to MICROTASK QUEUE
// console.log("end")       → sync → logs "end"
// stack is now empty

// event loops, Checks call stack is empty
// Event loop checks microtask queue FIRST — always
// → "promise" runs
// Microtask queue empty — now checks callback queue
// → "setTimeout" runs

// Output: start
// end
// promise
// setTimeout

console.log("1");
setTimeout(function () {
  console.log("2");
  Promise.resolve().then(function () {
    console.log("3");
  });
}, 0);
Promise.resolve().then(function () {
  console.log("4");
  setTimeout(function () {
    console.log("5");
  }, 0);
});
console.log("6");

// console.log("1")              → logs "1"
// setTimeout(fn-2, 0)           → callback queue: [fn-2]
// Promise.then(fn-4)            → microtask queue: [fn-4]
// console.log("6")              → logs "6"

// stack empty

// Event loop — microtask queue first:
// fn-4 runs → logs "4"
// fn-4 registers setTimeout(fn-5, 0)
//               → callback queue: [fn-2, fn-5]
//   microtask queue empty

// Event loop — callback queue:
// fn-2 runs → logs "2"
//   fn-2 registers Promise.then(fn-3)
//               → microtask queue: [fn-3]

// ← before moving to fn-5, clear microtasks first
//   fn-3 runs → logs "3"
//   microtask queue empty

// Event loop — back to callback queue:
//   fn-5 runs → logs "5"

// Take your time. Think about:

// What goes to which queue
// callback queue - setTimeout-2
// microtask queue - Promise-4

// Which queue gets cleared first
// Promise-4 before setTimeout-2 then Promise-3 before setTimeout-5

// When does each callback get registered
// setTimeout(fn-2)   → registered at the START — JS sees it immediately
// Promise(fn-4)      → registered at the START — JS sees it immediately
// Promise(fn-3)      → registered LATER — only when fn-2 runs
// setTimeout(fn-5)   → registered LATER — only when fn-4 runs

// Write the output and explain your reasoning.
// 1 - logs immediately
// 6 - logs immadiately
// 4 - the higher priority is going to log first
// 2 - then the lower priority
// 3 - higher
// 5 - lower

console.log("A");
setTimeout(function () {
  console.log("B");
}, 0);
Promise.resolve()
  .then(function () {
    console.log("C");
  })
  .then(function () {
    console.log("D");
  });
setTimeout(function () {
  console.log("E");
}, 0);
console.log("F");

// A
// F
// C
// D
// B
// E

// ✅ Callbacks
// ✅ Call Stack
// ✅ Web APIs
// ✅ Callback Queue
// ✅ Microtask Queue
// ✅ Event Loop
// ⬜ Promises       ← next
// ⬜ Async / Await
// ⬜ Error Handling
// ⬜ Mixed Problems
// Closures
// Recursion
