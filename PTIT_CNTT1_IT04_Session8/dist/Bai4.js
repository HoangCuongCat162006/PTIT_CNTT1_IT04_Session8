"use strict";
function mergeObjects(obj1, obj2) {
    return Object.assign(Object.assign({}, obj1), obj2);
}
const student = { name: "Cát", age: 19 };
const grade = { subject: "TypeScript", score: 8 };
const mergedObject = mergeObjects(student, grade);
console.log(mergedObject);
