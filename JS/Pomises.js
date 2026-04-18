// // Promise

// p = new Promise((resolve, reject) => {
//     app = "BMS"
//     if (app === "BMS")
//         resolve("1. open BMS");
//     else
//         reject("Please Consider BMS not found");
// })

// p.then((msg) => {
//     console.log(msg);
//     console.log("2. search movies");
// })
// .then(() => {
//     console.log("3. select seat");
// })
// .then(() => {
//     console.log("4. Ticket booked");
// })
// .catch((e) => {
//     console.log(e.message);
// })
// .finally(() => {
//     console.log("Close BMS App");
// });










// promises with setTimeout

let p = new Promise((resolve, reject) => {
    setTimeout(() => {
        let app = "BMS";
        if (app === "BMS") {
            resolve(app);
        } else {
            reject(new Error("BMS not found"));
        }
    }, 3000);
});

p.then((app) => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(`1. Opened ${app}`);
            resolve();
        }, 2000);
    });
})
.then(() => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("2. Search for a movie");
            resolve();
        }, 4000);
    });
})
.then(() => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("3. Select Seats");
            resolve();
        }, 8000);
    });
})
.then(() => {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("4. Ticket Booked");
            resolve();
        }, 1000);
    });
})
.catch((err) => {
    console.log("Error:", err.message);
})
.finally(() => {
    setTimeout(() => {
        console.log("Closed phone");
    }, 6000);
});