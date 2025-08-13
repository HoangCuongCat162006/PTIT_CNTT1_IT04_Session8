"use strict";
//Generic với mảng
const studentName = [];
// Ham genneric cơ bản
function identity(value) {
    return value;
}
const result = identity(3);
console.log(result);
// Ham Generic với 2 tham số
function pair(first, seccond) {
    return [first, seccond];
}
const resultPair = pair("Ptit", 4);
console.log(resultPair);
//Khai báo như trước
class NumberBox {
    constructor(value) {
        this.value = value;
    }
}
// Khai báo bằng Generic Class
class Box {
    constructor(value) {
        this.value = value;
    }
}
//Vidu
const numberBox = new Box(123);
console.log(numberBox);
// Sử dụng với kiểu dữ liệu mảng
class DataStore {
    constructor() {
        this.items = [];
    }
    addItem(item) {
        this.items.push(item);
    }
    getAll() {
        return this.items;
    }
}
const fruitStore = new DataStore();
fruitStore.addItem("Banana");
fruitStore.addItem("Apple");
console.log(fruitStore.getAll());
const option1 = {
    value: 100,
    name: "Ptit"
};
console.log(option1);
const productOption = {
    value: { name: "Java", id: 1 },
    name: "Ptit"
};
console.log(productOption);
//Contraint Generic
function getlength(item) {
    return item.length;
}
console.log(getlength("rikkei"));
function sayHello(person) {
    console.log(`hello,${person.name}`);
}
sayHello({ name: "Ptit" });
