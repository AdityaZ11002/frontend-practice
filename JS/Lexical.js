let gvar = 10;

function outer() {
    let ovar = 20;
    function inner() {
        let ivar = 30;

        console.log(gvar);
        console.log(ovar);
        console.log(ivar);
    }
    inner();
}

outer();



// // local
// //block
// //globle

// let gvar = 10;

// function outer() {
//     let ovar = 20;
//     function inner() {
//         let ivar = 30;
//         console.log(gvar); //10
//         console.log(ovar); //20
//         console.log(ivar); //30
//     }

//     console.log(gvar); //10
//     console.log(ovar); //20
//     console.log(ivar); //ref error
//     inner();
// }

// console.log(gvar); //10
// console.log(ovar); //ref error
// console.log(ivar); //ref error

// outer();