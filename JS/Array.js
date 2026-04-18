// // []
// const even = [2,4,6,8,10];
// console.log(even);

// new
let color = new Array("Pink","black","red");
console.log(color);
console.log(color[1]);
console.log(color[3]);

// Inbuit Method in Array!
//add
color.push("yellow"); // end
color.unshift("white"); // beginning
console.log(color);  // [ 'white', 'Pink', 'black', 'red', 'yellow' ]
//remove
color.pop(); // end
console.log(color); // [ 'white', 'Pink', 'black', 'red' ]
color.shift(); //first- white
console.log(color);  // [ 'Pink', 'black', 'red' ]
color.shift(); // first- pink
console.log(color); // [ 'black', 'red' ]

//[]
const even = [2,4,6,8,10];
console.log(even); // [ 2, 4, 6, 8, 10 ]

// splice - array.splice(start index, deletecount , item1 , item2)
even.splice(1,2,"red",10.5,true);
console.log(even); // [ 2, 'red', 10.5, true, 8, 10 ]

const nums = [1,2,3,4,5];
const newArr =nums.slice(1,4); // start ...... end (n-1)
console.log(newArr); // [ 2, 3, 4 ]
console.log(nums); // [ 1, 2, 3, 4, 5 ]






const letters = ['b', 'd', 'a', 'c', 'e'];
console.log(letters.indexOf('a')); // 2
console.log(letters.indexOf('f')); // -1
console.log(letters.includes('c')); // true
console.log(letters.includes('f')); // false
console.log(letters);
letters.sort(); // ascending
console.log(letters); // a, b, c, d, e
letters.reverse();
console.log(letters); // e, d, c, b, a


const numbers = [2, 4, 1, 3];
console.log(numbers);
// console.log(numbers.sort());
let newnum = numbers.slice(1, 3); // [4, 1] => new arr
console.log(newnum);
console.log(numbers);















// foreach loop
let fruits = ["apple", "banana", "cherry"];
fruits.forEach(fruit => console.log(fruit));
fruits.forEach(fruit => process.stdout.write(fruit + " "));
// Output: "apple", "banana", "cherry"








// map
let number = [1, 2, 3];
let squared = number.map(num => num * num);
console.log(squared); // Output: [1, 4, 9]
console.log(number);  // Output: [1, 2, 3]







// filter
let numbersf = [1, 2, 3, 4, 5];
let evenNumbers = numbersf.filter(num => num % 2 === 0);
console.log(evenNumbers); // Output: [2, 4]
console.log(numbersf);    // Output: [1, 2, 3, 4, 5]



// reduce
let numbersr = [1, 2, 3, 4];
let sum = numbersr.reduce((acc, num) => acc + num, 0);
console.log(sum);       // Output: 10
console.log(numbersr);  // Output: [1, 2, 3, 4]