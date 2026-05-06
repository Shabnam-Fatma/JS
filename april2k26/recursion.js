// What is recursion?
// A function that calls itself until a condition tells it to stop.

// The two parts — every recursive function needs both
// 1. Base case   → the condition that STOPS the recursion
// 2. Recursive case → the function calling itself

// Without a base case — infinite loop. Stack overflow. You saw this earlier.

// When to use recursion
// Use it when a problem has repeated sub-problems of the same type.
// Each problem is smaller version of the same problem. Perfect for recursion.

function countdown(n) {
  if (n === 0) {
    console.log("Done!");
    return;
  }
  console.log(n);
  countdown(n - 1); // calls itself
}
// countdown(3);
// Output:
// 3
// 2
// 1
// Done!

// Problem 1 — write from scratch
// Write a recursive function factorial(n) that:

// Returns 1 if n === 0 or n === 1 — base case
// Otherwise returns n * factorial(n - 1)

// Call it with factorial(5).
// Expected output:
// 120

function factorial(n) {
  if (n === 0 || n === 1) {
    return 1;
  }
  return n * factorial(n - 1);
}
console.log(factorial(5));

// factorial(5)
//   5 * factorial(4)
//       4 * factorial(3)
//           3 * factorial(2)
//               2 * factorial(1)
//                   returns 1

// Now unwinds back up:
//   2 * 1  = 2
//   3 * 2  = 6
//   4 * 6  = 24
//   5 * 24 = 120

// Problem 2 — countdown
// Write a recursive function countdown(n) that:

// Logs n
// Calls itself with n - 1
// Stops when n === 0 and logs "Go!"

// Expected output for countdown(5):
// 5
// 4
// 3
// 2
// 1
// Go!

function countdown(n) {
  if (n === 0) {
    console.log("Go!");
    return;
  }
  console.log(n);
  countdown(n - 1);
}
countdown(5);

// log(5), countdown(5)
//   log(4), countdown(4)
//     log(3), countdown(3)
//       log(2), countdown(2)
//         log(1), countdown(1)
//           log(), countdown(0)
//             returns "Go!"

// Problem 3 — sum
// Write a recursive function sum(n) that adds all numbers from 1 to n.
// sum(5) = 5 + 4 + 3 + 2 + 1 = 15
// Expected output:
// 15

function sum(n) {
  if (n <= 0) {
    return 0;
  }
  return n + sum(n - 1);
}
console.log(sum(5));

// sum(5)
//   5 + sum(4)
//        4 + sum(3)
//            3 + sum(2)
//                  2 + sum(1)
//                      1 + sum(0)
//                          return 0

// Write a recursive function power(base, exp) that calculates base to the power of exp.
// power(2, 3) = 2 * 2 * 2 = 8
// power(3, 4) = 3 * 3 * 3 * 3 = 81
// Rules:
// Base case — exp === 0 returns 1 (anything to the power of 0 is 1)
// Recursive case — base * power(base, exp - 1)

// Expected output:
// 8
// 81

function power(base, exp) {
  if (exp === 0) {
    return 1;
  }
  return base * power(base, exp - 1);
}
console.log(power(2, 3));

// 2 * f(2, 2)
//      2 * f(2,1)
//          2 * f(2,0)
//                1

// Mixed Problem 1 — predict the outputNo running. Write the exact output and explain every step.jsconsole.log("start");
console.log("start");
setTimeout(() => {
  console.log("setTimeout 1");
  Promise.resolve().then(() => {
    console.log("promise inside setTimeout");
  });
}, 0);
Promise.resolve()
  .then(() => {
    console.log("promise 1");
  })
  .then(() => {
    console.log("promise 2");
  });
setTimeout(() => {
  console.log("setTimeout 2");
}, 0);
console.log("end");

// cq [setTimeout2]
// mq []

// start
// end
// promise 1
// promise 2
// setTimeout 1
// promise inside setTimeout
// setTimeout 2

// Mixed Problem 2 — write your own
// Write a function loadApp that simulates an app loading. It must use all of these together:

// At least one setTimeout
// At least one Promise
// At least one async/await
// At least one try/catch

// The app should:
// 1. Log "App starting..."
// 2. Wait 1 second (setTimeout) then log "Server connected"
// 3. Fetch fake user data using a Promise that resolves with { name: "Siddiquah", role: "admin" }
// 4. Log "Welcome, Siddiquah — role: admin"
// 5. If the user role is not "admin" — throw an error "Access denied"
// 6. Log "App loaded successfully"
// Expected output:
// App starting...
// Server connected
// Welcome, Siddiquah — role: admin
// App loaded successfully

async function loadApp(user) {
  console.log("App starting...");

  // 1. wait for server connection
  await new Promise((resolve, reject) => {
    setTimeout(() => {
      console.log("Server connected");
      resolve();
    }, 1000);
  });

  // 2. fetch fake user data
  try {
    const userData = await new Promise((resolve, reject) => {
      resolve({ name: user, role: "admin" });
    });

    // 3. check role — throw if not admin
    if (userData.role !== "admin") {
      throw new Error("Access denied");
    }

    // 4. log welcome
    console.log(`Welcome, ${userData.name} - role: ${userData.role}`);

    // 5. log success
    console.log("App loaded successfully");
  } catch (err) {
    console.log(err.message);
  }
}
loadApp("Siddiquah");
