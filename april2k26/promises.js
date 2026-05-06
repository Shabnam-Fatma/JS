//   Promise created
// setTimeout handed to Web API
// JS moves on — nothing to run
// --- 1 second passes ---
// Web API puts callback in callback queue
// Event loop sees empty stack
// Callback runs → resolve("Order Ready")
// Promise state: pending → fulfilled
// .then() fires → logs "Order Ready"
// .catch() is skipped — no error

let myPromise = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Order Ready");
  }, 1000);
});
// myPromise
//   .then((message) => console.log(message))
//   .catch((err) => console.log(err));

// ## Problem 2 — rejection
// Write a Promise that:
// - Resolves if a number is greater than 10
// - Rejects with `"Number too small"` if it is 10 or less
// - Has `.then()` and `.catch()` chained
// - Test it twice — once with `15`, once with `5`

// Expected output for `15`:
// Valid number: 15

// Expected output for `5`:
// Error: Number too small

function promise(num) {
  return new Promise((resolve, reject) => {
    if (num == 5) {
      resolve(num);
    } else {
      reject("Number is invalid");
    }
  });
}
promise(6)
  .then((num) => num * 2)
  .then((res) => {
    return res + 10;
  })
  .then((result) => console.log(result))
  .catch((error) => console.log(error));

// Write a Promise chain that:
// - First Promise resolves with a number `5`
// - First `.then()` multiplies it by `2` and returns the result
// - Second `.then()` adds `10` and returns the result
// - Third `.then()` logs the final result
// - One `.catch()` at the end handles any error

// Expected output:
// ```
// 20
