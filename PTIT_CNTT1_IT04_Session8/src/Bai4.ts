function mergeObjects<T, U>(obj1: T, obj2: U): T & U {
    return { ...obj1, ...obj2 };
}
const student = { name: "Cát", age: 19 };
const grade = { subject: "TypeScript", score: 8 };

const mergedObject = mergeObjects(student, grade);

console.log(mergedObject);