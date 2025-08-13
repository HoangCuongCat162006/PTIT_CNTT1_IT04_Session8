"use strict";
function partialUpdate(obj, updates) {
    return Object.assign(Object.assign({}, obj), updates);
}
const user1 = { name: 'Cát', age: 20, job: 'Student' };
console.log(partialUpdate(user1, { age: 19 }));
const user2 = { name: 'Vinh', age: 22, job: 'Student' };
console.log(partialUpdate(user2, { name: 'Tuấn', job: 'Teacher' }));
