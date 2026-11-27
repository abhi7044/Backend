// Lecture 1
const express = require("express");
const app = express();

// Lecture -2 ---> create our first middleware
// middleware -> response send
// app.use((req, res, next) => {
    // let { query } = req.query;
    // if(query) {
    //     console.log(query);
    // }
    // console.log("Hi, I am middleware");
    // res.send("middleware finished");
    // return next(); 
    // console.log("this is after next()");
// });

// app.use((req, res, next) => {
//     console.log("Hi, I am 2nd middleware")
//     next(); 
// })


// Lecture -5 --> callback middleware
// app.use("/random", (req, res, next) => {
//     console.log("I am only for random");
//     next()
// });

// Lecture 6
// app.use("/api", (req, res, next) => {
//     let { token } = req.query;
//     if(token === "giveaccess") {
//         next();
//     }
//     res.send("ACCESS DENIED!");
// }); //ye ek middleware hai jo ki api ke liye create kar rhe hai kuki koi bhi data ko access na kar paye . 
// app.get("/api", (req, res) => {
//     res.send("data");
// });

// Lecture 7 --> Passing Multiple middleware 
const checkToken = (req, res, next) => {
    let { token } = req.query;
    if(token === "giveaccess") {
        next();
    }
    // res.send("ACCESS DENIED!");
    throw new Error("ACCESS DENIED");
}; 
app.get("/api", checkToken, (req, res) => {
    res.send("data");
});

// Lecture 8 --> error handeling (express Default) -express have default error handler
// app.get("/wrong", (req, res) => {
//     abcd = abcd;
// });

app.get("/", (req, res) => {
    res.send("Hi, I am root");
});
app.get("/random", (req, res) => {
    res.send("this is a random page");
});


// Lecture -4 --->logger, creating utility middleware
// app.use((req, res, next) => {
//     req.time =new Date (Date.now()).toString();
//     console.log(req.method, req.hostname, req.path, req.time);
//     next(); 
// });

//  Lecture -5 ---> 404 this is for that page which was not define 
app.use((req, res) => {
    res.status(404).res.send("Page not found");
});

app.listen(8080, () => {
    console.log("server listening to port 8080");
});