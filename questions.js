1. // let arr = ["apple", "banana", "watermalon", "orange", "mango"];
// console.log(arr.pop());

// let arr = ["apple", "banana", "watermalon", "orange", "mango"];
// console.log(arr[0]);



2. // let colors = ["red", "blue", "green"];
// colors.splice(1, 1, "yellow");
// console.log(colors);



3. // let numbers = [10, 20, 30];
// numbers.splice(0, 1);
// numbers.push(40);
// console.log(numbers);



4. // let animals = ["cat", "dog", "elephant", "lion"];
// console.log(animals.length);



5. // let fruits = ["apple", "banana", "mango"];
// if (fruits.includes("banana")) {
//     console.log("yes")
// }else {
//     console.log("No")
// }



// let fruits = ["apple", "banana", "mango"];
// for (i=0; i<fruits.length; i++) {
//     if (fruits[i] == "banana") {
//         console.log("yes")
// else{
//     console.log("No")
// }
//     }
// }



6. // let a = [1, 2, 3];
// let b = [4, 5, 6];
// console.log(a.concat(b))

// let a = [1, 2, 3];
// let b = [4, 5, 6];
// console.log([...a, ...b])



7. // let arr = [1, 2, 3, 4];
// arr.splice(0, 4)
// console.log(arr)

// let arr = [1, 2, 3, 4];
// for (i=0; arr.length != 0; i++) {
//     arr.pop()
// }
// console.log(arr)

// let arr = [1, 2, 3, 4];
// for (i=0; arr.length > 0; i++) {
//     arr.shift()
// }
// console.log(arr)

// let arr = [1, 2, 3, 4];
// res = [];
// for (i=0; arr.length != 0; i++) {
//     res.push(arr.shift())
// }
// console.log(arr)

// -------------Array------------------- //

1. // let numbers = [5, 10, 15, 20];
// sum = 0;
// for (i=0; i<numbers.length; i++){
//         sum += numbers[i]
// }
// console.log(sum)



2. // let numbers = [1, 4, 7, 8, 13];
// let evenNum = 0;
// for (i = 0; i<numbers.length; i++) {
//     if (numbers[i] % 2 == 0) {
//   evenNum++; 
//     }
// }
// console.log(evenNum);


let numbers = [12, 45, 7, 89, 23];
let largest = numbers[0];
let secondLargest = numbers[1];
for (i=0; i<numbers.length; i++) {
    if (numbers[i] > largest) {
        numbers[i] = largest;
        largest = secondLargest
    }
}
console.log(secondLargest)