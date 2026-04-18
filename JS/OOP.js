// //Using Object
// const student = {
//     name: "Anu",
//     id: 201,
//     grade: 3.4,

//     study : function(){
//         console.log("Student Studies");
//     },

//     sleep : function(){
//         console.log("Student sleeps");
//         console.log(`Student ${student.name} Sleeps`); //template literal

//     },

//     eat : function(){
//         console.log("Student Eats");
//     }
// };

// // console.log(student);
// console.log("the student name is: " , student.name);
// console.log("the student id is: " , student.id);
// console.log("the student grade is: " , student.grade);
// student.study();
// student.sleep();
// student.eat();



                                      //**// 



// //Creating with class


// class Student {
//     //properties
//     id = 101;
//     name = "Anusha";
//     grade = 7.8;

//     //behaviour
//     study() {
//         console.log(s1.name, "Student studies");
//     }
//     eat() {
//         console.log(s1.name, "Student eats");
//     }
// }

// //object creation
// const s1 = new Student();
// console.log(`The is id: ${s1.id}!`);
// console.log(`The is name: ${s1.name}!`);
// console.log(`The is grade: ${s1.grade}!`);
// s1.study();
// s1.eat();

                      //OR



// Creating with class
class Student {
    // properties
    id;
    name;
    grade;
    institute = "Kodnest"; // Default institute name

    // behaviour
    study() {
        // Correctly uses 'this.name' to refer to the object's name
        console.log(this.name, "Student studies");
    }
    eat() {
        // Correctly uses 'this.name' to refer to the object's name
        console.log(this.name, "Student eats");
    }
}  



// object creation
// --- First Student (s1) ---
const s1 = new Student();
// Assigning specific values to s1 properties
s1.id = 101;
s1.name = "Anusha";
s1.grade = 7.8;
// Displaying s1 properties
console.log(`The id is: ${s1.id}!`);
console.log(`The name is: ${s1.name}!`);
console.log(`The grade is: ${s1.grade}!`);
console.log(`The institute is: ${s1.institute}!`);
// Executing s1 methods
s1.study();
s1.eat();

console.log();

// --- Second Student (s2) ---
const s2 = new Student();
// Assigning specific values to s2 properties
s2.id = 201;
s2.name = "Aditya";
s2.grade = 8.8;

// Displaying s2 properties
console.log(`The id is: ${s2.id}!`);
console.log(`The name is: ${s2.name}!`);
console.log(`The grade is: ${s2.grade}!`);
// NOTE: s2 also has the default 'institute' property
console.log(`The institute: ${s2.institute}!`); 
// Executing s2 methods
s2.study();
s2.eat();              