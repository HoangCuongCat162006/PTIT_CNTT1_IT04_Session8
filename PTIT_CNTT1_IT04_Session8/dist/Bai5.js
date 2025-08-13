"use strict";
function findFirstEven(arr) {
    return arr.find(item => item % 2 === 0);
}
const numbers = [1, 3, 7, 8, 10];
const firstEven = findFirstEven(numbers);
console.log(firstEven);
