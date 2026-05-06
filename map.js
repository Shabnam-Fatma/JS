// 1.
// const nums = [1, 2, 3, 4, 5];
// let double = arr.map((i) => i*2)

// 2.
// const names = ["ali", "sara", "john"];
// let uc = names.map((i) => i.toUpperCase())

// 3.
// const prices = [100, 200, 300];
// let Rupee = prices.map((i) => {
//     return "₹"+ i
// })

// 4.
// const users = [
//   { id: 1, name: "Ali" },
//   { id: 2, name: "Sara" },
//   { id: 3, name: "John" }
// ];
// let nam = users.map((i) => i.name)

// 5.
// const prices = [100, 200, 300];
// let tax = prices.map((i) => {
//     let percent = (i * 10) / 100
//     let total = i + percent
//     return total
// })

// 6.
// const nums = [1, 2, 3];
// let objs = nums.map((i) => {
//     return { number: i}
// })
// console.log(objs)

// 7.
// const users = [
//   { first: "Ali", last: "Khan" },
//   { first: "Sara", last: "Ali" }
// ];
// let joined = users.map((i) => {
//     return i.first + i.last
// })

// 8.
// const students = [
//   { name: "Ali", marks: 80 },
//   { name: "Sara", marks: 40 }
// ];

// let stat = students.map((i) => {
//     let sta = ""
//     if(i.marks >= 50) {
//         sta = "Pass"
//     }
//     else {
//         sta = "Fail"
//     }
//     return {
//         ...i, status: sta
//     }
// })

// 9.
// const nums = [10, 20, 30, 40];
// let addIdx = nums.map((i, idx) => {
//     return i+idx
// })

// 10.
// const arr = [[1,2], [3,4], [5,6]];
// console.log(arr.flat())
