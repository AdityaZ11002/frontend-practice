//spread operator or Rest
 
function add(...numbers) {
    let sum = 0;
    for (let num of numbers) {
        sum = sum + num;
    }
    return sum;
}

console.log(add(1, 2, 3));      // 6
console.log(add(10, 20, 30, 40));  // 100
console.log(add());           // 0