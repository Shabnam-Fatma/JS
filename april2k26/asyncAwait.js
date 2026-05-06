// What is async/await?
// It is not a new concept. It is just a cleaner way to write Promises.
// Under the hood — 100% the same thing. Same queues, same event loop, same microtasks. Just easier to read.
// await only pauses the async function — not the whole program. Everything outside keeps running.

async function run() {
  try {
    const num = await promise(5); // wait for Promise to resolve
    const doubled = num * 2; // normal code
    const result = doubled + 10; // normal code
    console.log(result); // normal code
  } catch (error) {
    console.log(error);
  }
}

async function run() {
  console.log("A");
  const data = await fetchSomething(); // pauses HERE
  console.log("B"); // runs after Promise resolves
}
run();
console.log("C");
// Output:
// ```
// A
// C        ← JS does not sit and wait — it moves on
// B        ← runs after Promise resolves

// ── Promise chain ──────────────────────
getUserData(id)
  .then((user) => getOrders(user.id))
  .then((orders) => getItems(orders[0]))
  .then((items) => console.log(items))
  .catch((err) => console.log(err));

// ── async/await ────────────────────────
async function run() {
  try {
    const user = await getUserData(id);
    const orders = await getOrders(user.id);
    const items = await getItems(orders[0]);
    console.log(items);
  } catch (err) {
    console.log(err);
  }
}
run();
// try — put your await calls here.
// catch — runs if any Promise rejects.

// ## The 4 rules — memorise these
// ```
// 1. async goes before the function keyword
// 2. await only works INSIDE an async function
// 3. await pauses that function — not the whole program
// 4. try/catch handles errors instead of .catch()

// Rewrite this using async/await
// promise(5)
//     .then((num) => num * 2)
//     .then((res) => res + 10)
//     .then((final) => console.log(final))
//     .catch((error) => console.log(error));

// Rules:
// async function called run
// await to get the resolved value
// Math done as normal variables
// try/catch for error handling
// Call run() at the end

async function run(num) {
  try {
    const number = await promise(num);
    const mul = number * 2;
    const result = mul + 10;
    console.log(result);
  } catch (err) {
    console.log(err);
  }
}
run(5);
