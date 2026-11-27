// Lecture 1
// const { faker } = require('@faker-js/faker');

// let getRandomUser = () => {
//   return{
//     id: faker.string.uuid(), // generates a random UUID
//     username: faker.internet.username(), // generates a random username
//     email: faker.internet.email(), // generates a random email address
//     password: faker.internet.password(), // generates a random password
//   };
// }

// console.log(getRandomUser());

// Lecture 2
const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    database: 'delta_app',
    password: 'preetam704'
});

let q = "SHOW TABLES";

try{
    connection.query(q, (err, result) => {
        if(err) throw err;
        console.log(result);
        console.log(result.length);
        console.log(result[0]);
        console.log(result[1]);
    });

} catch(err){
    console.log(err);
}

connection.end();

let getRandomUser = () => {
  return{
    id: faker.string.uuid(),
    username: faker.internet.username(),
    email: faker.internet.email(),
    password: faker.internet.password(),
  };
}

// Lecture 5
// const { faker } = require('@faker-js/faker');
// const mysql = require('mysql2');

// const connection = mysql.createConnection({
//     host: 'localhost',
//     user: 'root',
//     database: 'delta_app',
//     password: 'preetam704'
// });

 // inserting new data
// let q = "INSERT INTO user (id, username, email, password) VALUES ?";
// let users = [
//     ["123b", "123_newuserb", "abc@gmail.comb", "abcb"],
//     ["123c", "123_newuserc", "abc@gmail.comc", "abcc"],
// ];

// try{
//     connection.query(q, [users], (err, result) => {
//         if(err) throw err;
//         console.log(result);
//         console.log(result.length);
//         console.log(result[0]);
//         console.log(result[1]);
//     });

// } catch(err){
//     console.log(err);
// }

// connection.end();

// let getRandomUser = () => {
//   return{
//     id: faker.string.uuid(),
//     username: faker.internet.username(),
//     email: faker.internet.email(),
//     password: faker.internet.password(),
//   };
// }

// Lecture 6
// const { faker } = require('@faker-js/faker');
// const mysql = require('mysql2');

// const connection = mysql.createConnection({
//     host: 'localhost',
//     user: 'root',
//     database: 'delta_app',
//     password: 'preetam704'
// });


// let getRandomUser = () => {
//   return[
//     faker.string.uuid(),
//     faker.internet.username(),
//     faker.internet.email(),
//     faker.internet.password(),
//   ];
// };
// let q = "INSERT INTO user (id, username, email, password) VALUES ?";

// let data = [];
// for(let i= 1; i<=100; i++){
//     data.push(getRandomUser());
// }

// try{
//     connection.query(q, [data], (err, result) => {
//         if(err) throw err;
//         console.log(result);
//         console.log(result.length);
//         console.log(result[0]);
//         console.log(result[1]);
//     });

// } catch(err){
//     console.log(err);
// }

// connection.end();

// Lecture 8
// const { faker } = require('@faker-js/faker');
// const mysql = require('mysql2');
// const express = require("express");
// const app = express();
  
// const connection = mysql.createConnection({
//     host: 'localhost',
//     user: 'root',
//     database: 'delta_app',
//     password: 'preetam704'
// });


// let getRandomUser = () => {
//   return[
//     faker.string.uuid(),
//     faker.internet.username(),
//     faker.internet.email(),
//     faker.internet.password(),
//   ];
// };
 
// app.get("/", (req, res) => {
//     let q = `SELECT count(*) FROM user`;
//     try{
//         connection.query(q, (err, result) => {
//             if(err) throw err;
//             // console.log(result);
//             // res.send(result);
//             console.log(result[0]["count(*)"]);
//             res.send("success");
//         });

//     } catch(err){
//         console.log(err);
//         res.send("some error in DB");
//     }
// });

// app.listen(8080, () => {
//     console.log("Server is running on port 8080");
// });

// connection.end();

// Lecture 9
// const { faker } = require('@faker-js/faker');
// const mysql = require('mysql2');
// const express = require("express");
// const app = express();
// const path = require("path");

// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "views"));
  
// const connection = mysql.createConnection({
//     host: 'localhost',
//     user: 'root',
//     database: 'delta_app',
//     password: 'preetam704'
// });


// let getRandomUser = () => {
//   return[
//     faker.string.uuid(),
//     faker.internet.username(),
//     faker.internet.email(),
//     faker.internet.password(),
//   ];
// };
 
// app.get("/", (req, res) => {
//     let q = `SELECT count(*) FROM user`;
//     try{
//         connection.query(q, (err, result) => {
//             if(err) throw err;
//             let count = result[0]["count(*)"];
//             res.render("home.ejs", { count });
//         });

//     } catch(err){
//         console.log(err);
//         res.send("some error in DB");
//     }
// });

// app.listen(8080, () => {
//     console.log("Server is running on port 8080");
// });
// connection.end();

// Lecture 10
// const { faker } = require('@faker-js/faker');
// const mysql = require('mysql2');
// const express = require("express");
// const app = express();
// const path = require("path");

// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "views"));
  
// const connection = mysql.createConnection({
//     host: 'localhost',
//     user: 'root',
//     database: 'delta_app',
//     password: 'preetam704'
// });


// let getRandomUser = () => {
//   return[
//     faker.string.uuid(),
//     faker.internet.username(),
//     faker.internet.email(),
//     faker.internet.password(),
//   ];
// };
 
// app.get("/", (req, res) => {
//     let q = `SELECT count(*) FROM user`;
//     try{
//         connection.query(q, (err, result) => {
//             if(err) throw err;
//             let count = result[0]["count(*)"];
//             res.render("home.ejs", { count });
//         });

//     } catch(err){
//         console.log(err);
//         res.send("some error in DB");
//     }
// });

// // show route
// app.get("/user", (req, res) => {
//     let q = `SELECT * FROM user`;

//     try{
//         connection.query(q, (err, users) => {
//             if(err) throw err;
//             // console.log(result);
//             // res.send(result);
//             res.render("showusers.ejs", { users })
//         });

//     } catch(err){
//         console.log(err);
//         res.send("some error in DB");
//     }
// });

// app.listen(8080, () => {
//     console.log("Server is running on port 8080");
// });

// Lecture 11
// const { faker } = require('@faker-js/faker');
// const mysql = require('mysql2');
// const express = require("express");
// const app = express();
// const path = require("path");

// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "views"));
  
// const connection = mysql.createConnection({
//     host: 'localhost',
//     user: 'root',
//     database: 'delta_app',
//     password: 'preetam704'
// });


// let getRandomUser = () => {
//   return[
//     faker.string.uuid(),
//     faker.internet.username(),
//     faker.internet.email(),
//     faker.internet.password(),
//   ];
// };
 
// app.get("/", (req, res) => {
//     let q = `SELECT count(*) FROM user`;
//     try{
//         connection.query(q, (err, result) => {
//             if(err) throw err;
//             let count = result[0]["count(*)"];
//             res.render("home.ejs", { count });
//         });

//     } catch(err){
//         console.log(err);
//         res.send("some error in DB");
//     }
// });

// show route
// app.get("/user", (req, res) => {
//     let q = `SELECT * FROM user`;

//     try{
//         connection.query(q, (err, users) => {
//             if(err) throw err;
//             // console.log(result);
//             // res.send(result);
//             res.render("showusers.ejs", { users })
//         });

//     } catch(err){
//         console.log(err);
//         res.send("some error in DB");
//     }
// });

// Edit Route
// app.get("/user/:id/edit", (req, res) => {
//     let { id } = req.params;
//     let q = `SELECT * FROM user WHERE id='${id}'`;
//     try{
//         connection.query(q, (err, result) => {
//             if(err) throw err;
//             let user = result[0];
//             res.render("edit.ejs", { user });
//         });

//     } catch(err){
//         console.log(err);
//         res.send("some error in DB");
//     }
// });

// app.listen(8080, () => {
//     console.log("Server is running on port 8080");
// });