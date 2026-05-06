// let promise = new Promise((resolve, reject) => {
//     console.log("I am a Promise")
//     // reject("Error")
//     resolve("Success")
// })
// promise

// function getData(dataId, getNextData) {
// return new Promise ((resolve, reject) => {
//     setTimeout(() => {
//         console.log("Data", dataId);
//         resolve("Success")
//         if(getNextData) {
//             getNextData();
//         }
//     }, 5000)
// })
// }
// let res = getData(12345)
// res
// // res

// const getPromise = () => {
//      return new Promise((resolve, reject) => {
//         console.log("I am a promise");
//         resolve("Success");
//          // reject("Network Error")
//     })
// }
// let promise = getPromise();
// promise.then((res) => {
//     console.log("Promise fulfilled", res)
// })
// promise.catch((err) => {
//     console.log("Rejected", err)
// })

// const asyncFunc1 = () => {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("Data1")
//             resolve("Success")
//         }, 2000)
//     })
// }
// const asyncFunc2 = () => {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("Data2")
//             resolve("Success")
//         }, 2000)
//     })
// }
// console.log("Fetching data1...")
// asyncFunc1().then((res) => {
//     console.log(res)
//     console.log("Fetching data2...")
//     asyncFunc2().then((res) => {
//         console.log(res)
//     })
// })

// Using with callback

// function getData(dataId) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("Data", dataId)
//             resolve("Success")
//         }, 3000)
//     })
// }
// getData(1).then((res) => {
//     console.log(res)
//     getData(2).then(() => {
//         console.log(res)
//     })

// })
// Writing the actual promise chaining
// getData(1)
// .then((res) => {
//     return getData(2)
// })
// .then((res) => {
//     return getData(3)
// })
// .then((res) => {
//     console.log(res)
// })
