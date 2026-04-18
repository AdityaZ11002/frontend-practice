//Function with No Input and No Output
function addNumbers1() {
  let a = 10;
  let b = 20;
  let sum = a + b;
  console.log("Sum is:", sum);
}
addNumbers1(); // Output: Sum is: 30


//Function with Input and No Output
function addNumbers2(a, b) {
  let sum = a + b;
  console.log("Sum is:", sum);
}
addNumbers2(10, 40); // Output: Sum is: 50


//Function with no Input and With Output
function addNumbers3() {
  let a = 10;
  let b = 30;
  let sum = a + b;
  return sum;
}
console.log(addNumbers3()); //Output: 40


//Function with Input and Output
function addNumbers4(a, b) {
  let sum = a + b;
  return sum;
}
var res = addNumbers4(50, 50);
console.log(res); // Output: 100








































// // Type 1: With parameters and WITH return value
// function add1(a, b) {
//   return a + b;
// }
// console.log("Type 1 (with params, with return):", add1(5, 10));

//                                                                     //*//


// // Type 2: With parameters but WITHOUT return value
// function add2(a, b) {
//   console.log("Type 2 (with params, without return):", a + b);
// }
// add2(5, 10);

//                                                                     //*//


// // Type 3: Without parameters but WITH return value
// function add3() {
//   return 5 + 10;
// }
// console.log("Type 3 (without params, with return):", add3());

//                                                                     //*//


// // Type 4: Without parameters and WITHOUT return value
// function add4() {
//   console.log("Type 4 (without params, without return):", 5 + 10);
// }
// add4();




