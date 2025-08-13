"use strict";
function findElement(arr, value) {
    return arr.find(item => item === value);
}
const number = [1, 3, 5, 7, 9];
console.log(findElement(number, 5));
console.log(findElement(number, 8));
const fruits = ["apple", "banana", "cherry"];
console.log(findElement(fruits, "banana"));
