var a = 10;
// var a = 10.10;
// var a = 10/0;
console.log(a);
console.log(typeof a); // Number

var b = "hello";
console.log(b);
console.log(typeof b); // String

var c = true; // true/false
console.log(c); // true;
console.log(typeof c); // boolean

var d;
console.log(d); //undefined
console.log(typeof d);

console.log();

var d;
//console.log(x); // not undefined // When we not declared as well as not initialized then we get Not Undefined.
console.log(d); //undefined // When ever we declared but bot initialized then we get Undefined.
console.log(typeof d); // undefined

var z = null;
console.log(z); //null
console.log(typeof z); //object












//complex
//function

function greet() {
    console.log("hello maam");
}
greet(); //hello maam

//Array
let numbers = [1,2,3,4,5];
console.log(numbers); // [1,2,3,4,5];
console.log(numbers[2]); // 3

//object
let person = {
    id: 101,
    name: "Aditya",
    age: 23
};
console.log(person); // { id: 101, name: "Aditya", age: 23 }
console.log(person.name); // Aditya
console.log(person.age); // 23