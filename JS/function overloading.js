// function overloading -
// function with same name but different number of parameters not posssible

function add(){
  console.log(5+5);// 0 parameters
}

function add(a,b){
  console.log(a+b);// 2 parameters
}

function add(a,b,c){
  console.log(a+b+c);// 3 parameters
}

function add(a,b,c,d){
  console.log(a+b+c+d);//4 parameters
}

add(); // 0 para - NaN
add(10,20); // 2 para - NaN
add(10, 20, 30); // 3 para - NaN
add(10,20,30,40); // 4 para - 100


// Important Note: JavaScript doesn't support true function overloading like other languages do. 
// When you define multiple functions with the same name, the last one overwrites all the previous ones. 
// That's why this code shows NaN for most calls and only 100 for the last one (which has 4 parameters matching the last function definition).
// This is a common concept people learn about, but it's good to understand that JavaScript works differently than languages like Java or C++ that support true function overloading!