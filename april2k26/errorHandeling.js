// There are 3 types of errors in JavaScript:

// 1. Syntax Error   → code is written wrong, JS cannot even read it
// 2. Runtime Error  → code is fine, but something breaks while running
// 3. Logical Error  → code runs fine, but gives wrong result

// Runtime Errors:
//   ├── ReferenceError  → using a variable that does not exist
//   ├── TypeError       → wrong type operation (calling undefined as function)
//   ├── RangeError      → value out of allowed range (stack overflow)
//   ├── URIError        → bad URI encoding
//   └── EvalError       → error in eval()

// Logical errors are the sneaky ones — JavaScript does not throw anything.
// Your code runs fine but gives the wrong answer. Only you can catch these.

// ------------------------------------------------------------------------------------------------------------

try {
  // code that might break
} catch (err) {
  // runs if something breaks
} finally {
  // runs ALWAYS — whether error or not
}

try {
  let result = 10 / 0;
  console.log(result); // Infinity — no error actually
  JSON.parse("not valid json"); // ← this throws an error
  console.log("never reaches"); // skipped
} catch (err) {
  //error object
  console.log("Error caught:", err.message);
} finally {
  console.log("always runs");
}
// Infinity
// Error caught:
// always runs

function divide(a, b) {
  if (b === 0) {
    throw new Error("Cannot divide by zero");
  }
  return a / b;
}

try {
  console.log(divide(10, 0));
} catch (err) {
  console.log(err.message); // "Cannot divide by zero"
}

// throw stops the function immediately and sends the error to the nearest catch.

async function getData() {
  try {
    const res = await fetch("/api/data");
    const data = await res.json();
    console.log(data);
  } catch (err) {
    console.log("Failed:", err.message);
  }
}

// ------------------------------------------------------------------------------------------------------------

// Problem 1
// Write a function divide(a, b) that:

// Throws an error if b is 0 with message "Cannot divide by zero"
// Throws an error if either a or b is not a number with message "Both inputs must be numbers"
// Otherwise returns the result

// Wrap the calls in try/catch and test three cases:

// divide(10, 2) → should work
// divide(10, 0) → should catch division error
// divide(10, "hello") → should catch type error

// Expected output:
// 5
// Cannot divide by zero
// Both inputs must be numbers

function divide(a, b) {
  if (b === 0) {
    throw new Error("Cannot divide by zero");
  } else if (typeof a != "number" || typeof b != "number") {
    throw new Error("Both inputs must be numbers");
  }
  return a / b;
}
try {
  console.log(divide(10, 2));
} catch (err) {
  console.log(err.message);
}
try {
  console.log(divide(10, 0));
} catch (err) {
  console.log(err.message);
}
try {
  console.log(divide(10, "2"));
} catch (err) {
  console.log(err.message);
} finally {
  console.log("Divide attempted");
}
