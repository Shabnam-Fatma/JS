// function greetUser(callback) {
//     callback("Shabnam")
// }
// function printName(name) {
//     console.log(name)
// }
// greetUser(printName)

// function sayHello(name) {
//     console.log(name)
// }
// // sayHello("Ali")
// function greet(x) {
//     x("Ali")
// }
// greet(sayHello)

// function test(cb) {
//   console.log("Start");
//   setTimeout(cb, 0);
//   console.log("End");
// }
// test(function() {
//   console.log("Middle");
// });

// function sum(a, b) {
//   console.log(a, b);
// }
// function calculator(a, b, callback) {
//   callback(a + b);
// }
// calculator(1, 2, sum)

// function getData(dataId, getNextData) {
//     setTimeout(() => {
//         console.log("Data", dataId);
//         if(getNextData) {
//             getNextData();
//         }
//     }, 2000)
// }
// // callback Hell
// getData(1, () => {
//     getData(2, () => {
//         getData(3)
//     });
// })

// Baby
// function shout(text) {
//     console.log(text.toUpperCase())
// }
// function runWithCallback(str, callback) {
//     return callback(str)
// }
// console.log(runWithCallback("Oye", shout))

// Beginner
// function doTwice(callback) {
// console.log(callback())
// console.log(callback())
// }
// doTwice((callback) => console.log("ping"));

// Junior
const words = ["apple", "go", "banana", "hi", "javascript"];
const longWords = words.filter((words) => words.length > 3);
console.log(longWords);
console.log(words);

// Mid
// function fetchData(url, onSuccess, onError) {
//   if (url.includes("good")) {
// onSuccess("Data loaded!")
// }else {
// onError("Network failed")
// }
// }
// fetchData("good-api.com",
//   data => console.log("✅", data),
//   err  => console.log("❌", err)
// );
// fetchData("bad-api.com",
//   data => console.log("✅", data),
//   err  => console.log("❌", err)
// );
