//Generic với mảng
const studentName:Array<string>=[];


// Ham genneric cơ bản
function identity<T>(value:T):T{
    return value;
}

const result =identity<number>(3);
console.log(result);

// Ham Generic với 2 tham số

function pair<A,B>(first:A,seccond:B):[A,B]{
    return [first,seccond];
}
const resultPair=pair<string,number>("Ptit",4);
console.log(resultPair);



    
//Khai báo như trước
class NumberBox{
    value:number;
    constructor(value:number){
        this.value=value;
    }
}

// Khai báo bằng Generic Class
class Box<T>{
    value:T;
    constructor(value:T){
        this.value=value;
    }
}

//Vidu
const numberBox=new Box<number>(123);
console.log(numberBox);


// Sử dụng với kiểu dữ liệu mảng
class DataStore<T>{
    private items:T[]=[];
    addItem(item:T):void{
        this.items.push(item);
    }
    getAll():T[]{
        return this.items;
    }
}

const fruitStore=new DataStore<string>();
fruitStore.addItem("Banana");
fruitStore.addItem("Apple");

console.log(fruitStore.getAll());







// Generic Interface
interface Option<T>{
    value:T;
    name:string;

}

const option1:Option<number>={
    value:100,
    name:"Ptit"
}
console.log(option1);

//vidu

interface Product{
    id:number;
    name:string;
}

const productOption:Option<Product>={
    value:{name:"Java",id:1},
    name:"Ptit"
}

console.log(productOption);





//Contraint Generic
function getlength<T extends {length:number}>(item:T):number{
    return item.length;
}

console.log(getlength("rikkei"));


//Su dung voi interface

interface hasName{
    name:string;
}
function sayHello<T extends hasName>(person:T):void{
    console.log(`hello,${person.name}`);
}
sayHello({name:"Ptit"});