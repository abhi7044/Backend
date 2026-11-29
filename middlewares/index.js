// This page for the Error handeling middleware

const express = require("express");
const app = express();
const ExpressError = require("./ExpressError");

const checkToken = (req, res, next) => {
    let { token } = req.query;
    if(token === "giveaccess") {
        next();
    }
    throw new ExpressError(401, "ACCESS DENIED!"); //Lecture 2
}; 
app.get("/api", checkToken, (req, res) => {
    res.send("data");
});


app.get("/", (req, res) => {
    res.send("Hi, I am root");
});
app.get("/random", (req, res) => {
    res.send("this is a random page");
});

// --> error handeling (express Default) -express have default error handler
app.get("/err", (req, res) => {
    abcd = abcd;
});

// Lecture 4
app.get("/admin", (req, res) => {
    throw new ExpressError(403, "Access to admin is forbidden");
});

// Lecture 3
app.use((err, req, res, next) => {
    let { status = 500, message = "Some Error Occured" } = err;
    res.status(status).send(message );
});
// app.use((err, req, res, next) => {
//     let { status, message } = err;
//     res.status(status).send(message ); // without set any default status or message it give the undefined .
// });

// Lecture -2
// app.use((err, req, res, next) => {
//     console.log("------ERROR-----");
//     res.send(err); //Lecture 2
// });

// Lecture 1
// app.use((err, req, res, next) => {
//     console.log("------ERROR-----");
//     next(err);
// });
// app.use((err, req, res, next) => {
//     console.log("------ERROR2 MiddleWare-----");
//     next(err);
// });
 
app.use((req, res) => {
    res.status(404).res.send("Page not found");
});

app.listen(3000, () => {
    console.log("server listening to port 3000");
});