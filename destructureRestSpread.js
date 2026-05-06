// Destructuring

// let person = {
//     name: "Shabnam",
//     age: 21
// }
// let {name, age} = person;
// console.log(age)

// arr = [1, 2, 3, 4, 5, 6];
// let [a, b, c, d] = arr
// console.log(c)

// Spread
// let nums = [1, 2, 3, 4, 5]
// console.log(...nums)

// let person = {
//     name: "Shabnam",
//     age: 21
// }
// console.log({...person, age:20, gender: "female"})

// Rest
// let rest = (...numbers) => {
//     console.log(numbers)
// }
// rest(1, 2, 3, 4, 5)

// Destructuring with rest

// let arr = [1, 2, 3, 4, 5]
// let [a, ...b] = arr
// console.log(b)

// Changing Key

// const student = {
//   name: "Sara",
//   marks: 95
// };
// let {name: studentName, marks: studentMarks} = student
// // let {marks} = student
// console.log(student)

// Questions

// const user = {
//   username: "sam",
//   email: "sam@gmail.com",
//   country: "India"
// };
// let {username, country} = user;
// console.log(username)

// const insaan = {
//   name: "A",
//   age: 20,
//   city: "Delhi"
// };
// let newObj = {...insaan, age: 25}
// console.log(newObj)

// let array = [1, 2, 3, 4, 5, 6];
// let newArr = [...array, 7]
// console.log(newArr)

// const product = {
//   id: 1,
//   name: "Phone",
//   price: 20000,
//   brand: "Samsung"
// };
// let {id, ...b} = product
// console.log(b)

// const profile = {
//   name: "Ali",
//   age: 22,
//   location: "Mumbai",
//   followers: 300
// };
// let {name, age} = profile
// console.log(name)
// let fol = {...profile, followers: profile.followers+100}
// console.log(fol)

// const user = {
//   id: 1,
//   name: "Sara",
//   stats: {
//     posts: 10,
//     likes: 50
//   }
// };
// let newUser = {...user}
// console.log(newUser.stats.likes= 100)

// const colors = ["red", "blue", "green"];
// let [firstColor, secondColor] = colors
// console.log(firstColor)
// console.log(secondColor)

// const numbers = [1, 2, 3];
// let newNumbers = [...numbers, 4]
// console.log(newNumbers)

// const user = {
//   name: "Ali",
//   age: 22,
//   city: "Delhi"
// };
// let {name} = user
// let {city} = user
// console.log(name)
// console.log(city)

// function sumAll(...a) {
//   return a.reduce((acc, cv) => acc + cv,0)
// }
// console.log(sumAll(1,2,3,4))

// const student = {
//   name: "Sara",
//   marks: 95
// };

// let {name: studentName, marks: studentMarks} = student
// // let {marks} = student
// console.log(student)

// const user = {
//   name: "Ali",
//   age: 22
// };

// let newObj = {...user, isOnline: true}
// console.log(newObj)

// const user = {
//   name: "Ali",
//   age: 22,
//   city: "Delhi",
//   country: "India"
// };
// let {name, ...restInfo} = user
// console.log(restInfo)
