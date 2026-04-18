// Arguments - Array like Object

function add() {
    if (arguments.length === 0) {
        return "no arguments";
    } else if (arguments.length === 2) {
        return arguments[0] + arguments[1]; // Adds two numbers
    } else if (arguments.length === 3) {
        return arguments[0] + arguments[1] + arguments[2]; // Adds three numbers
    } else if (arguments.length === 4) {
        return arguments[0] + arguments[1] + arguments[2] + arguments[3]; // Adds four numbers
    } else {
        return "Invalid number of arguments.";
    }
}

console.log(add());
console.log(add(1, 2));
console.log(add(1, 2, 3));
console.log(add(1, 2, 3, 4));
console.log(add(1, 2, 3, 4,5));