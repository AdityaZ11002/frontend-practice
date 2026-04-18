// If Statement - A student is eligible for voting if age >= 18.
const age = 5;
if(age >= 18){
    console.log("student is eligible for voting");
}
else{
    console.log("student is not eligible for voting");
}
console.log("Thank you");

//If-Else Statement - Write a program to check if a number is positive or negative.
let num = 5;

if (num >= 0) {
    console.log("Positive number");
} else {
    console.log("Negative number");
}

//If-Else Ladder- Check if a number is positive, negative, or zero.
// Check if a number is positive, negative, or zero
let number = 0;

if (number > 0) {
    console.log("Positive number");
} else if (number < 0) {
    console.log("Negative number");
} else {
    console.log("Zero");
}


// Nested If - A student passes if marks >= 40. If marks >= 80, show "Distinction".
let marks = 85;

if (marks >= 40) {
    if (marks >= 80) {
        console.log("Distinction");
    } 
    else {
        console.log("Pass");
    }
} 
else {
    console.log("Fail");
}


console.log();
console.log('Switch Case 1.');
// Switch Case 1. Print the grade based on letter (A=Excellent, B=Good, C=Average, D=Poor)
// Print the grade based on letter
let grade = 'B';

switch (grade) {
    case 'A':
        console.log("Excellent");
        break;
    case 'B':
        console.log("Good");
        break;
    case 'C':
        console.log("Average");
        break;
    case 'D':
        console.log("Poor");
        break;
    default:
        console.log("Invalid grade");
}

console.log();
console.log('Switch Case 2.');
// 2. print the season based on months in the year (3,4,5 - summer) (11,12,1,2 - winter) (6,7,8,9 - rainy)
let month = 12;

switch (month) {
    case 3:
    case 4:
    case 5:
        console.log("Summer");
        break;
    case 6:
    case 7:
    case 8:
    case 9:
        console.log("Rainy");
        break;
    case 11:
    case 12:
    case 1:
    case 2:
        console.log("Winter");
        break;
    default:
        console.log("Invalid month");
}


                                                                    //**//


















console.log();
console.log('For Loop');
//---------- Looping constructs ----------

//For Loop - Print the first 10 natural numbers.
for (let i = 1; i <= 10; i++) {
    console.log(i);
}


console.log();
console.log('While Loop');
//While Loop - Print numbers from 1 to 5 using while loop.
let count = 1;
while (count <= 5) {
    console.log(count);
    count++;
}


console.log();
console.log('Do-While Loop');
//Do- while print first 5 multiples of 2
let z = 1;
do {
    console.log(z * 2);
    // process.stdout.write((2 * z) + " - "); // used to put output in same line
    z++;
} while (z <= 5);



//Do-While Loop: ATM machine: Keep asking PIN until the user enters 1234.
    // ANS. solution of this code is in => popups.html


                                           //**// 























                                            
console.log();
console.log('For_of Loop');
//For_of Loop - Print all fruits in a basket.
let fruits = ["apple", "banana", "cherry"];
console.log(fruits);
for (let fruit of fruits) {   // 'of' for Array
    console.log(fruit);
}

console.log();
console.log('For_in Loop');
//For_in - Print all student details from an object.
let student = {name: "John", age: 20, grade: "A"};
console.log(student);
for (let key in student) {    // 'in' for Object 
    console.log(key + ": " + student[key]);
}


console.log();
console.log('For_each Loop');
//forEach Loop - Print the squares of all numbers in an array.
let numbers = [1, 2, 3, 4, 5];
numbers.forEach(num => console.log(num * num));




                                               //**// 






































//---------- control flow modifiers----------

console.log();
console.log('Break Statement');
//Break Statement - Question: Stop printing when number reaches 3
// Stop printing when number reaches 3
for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        break;
    }
    console.log(i);
}


console.log();
console.log('Continue Statement');
//Continue Statement -Question: Skip printing number 3
// Skip printing number 3
for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        continue;
    }
    console.log(i);
}



