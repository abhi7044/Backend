// Lecture 2
const mongoose = require('mongoose');


main()
    .then(() => { // if connection is successful promise will be resolved and then block will be executed -- here we use promise chaining
        console.log("connection successful");
})
.catch(err => console.log(err));

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/test");
}

// Lecture 3
const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number,
});

// Lecture 4
const User = mongoose.model('User', userSchema);  // here collection is created in the database  ---. User == users

// Lecture 5
// const user1 = new User({
//     name: "Adam",
//     email: "adam@yahoo.in",
//     age: 48,
// });

// const user2 = new User({
//     name: "Eve",
//     email: "eve@google.com",
//     age: 48,
// });

// user1.save().then((res) => {
//     console.log(res);
// }).catch((err) => {
//     console.log(err);
// });

// user2.save().then((res) => {
//     console.log(res);
// }).catch((err) => {
//     console.log(err);
// });

// Lecture 6
// User.insertMany ([
//     {name: "Tony", email: "tony@google.com", age: 48},
//     {name: "bruce", email: "bruce@google.com", age: 48},
//     {name: "peter", email: "peter@google.com", age: 48},
// ]).then((res) => {
//     console.log(res);
// });

// Lecture 7

// User.find({})
//    .then((res) => {
//         console.log(res);
//    }).catch((err) => {
//         console.log(err);
//    });

// User.find({ age: { $gt: 47 } })
//    .then((res) => {
//         console.log(res[0].name);
//    }).catch((err) => {
//         console.log(err);
//    });

User.findOne({ age: { $gt: 47 } })
   .then((res) => {
        console.log(res.name);
   }).catch((err) => {
        console.log(err);
   });

// User.findById("6afdd43e8aac3bdbac1c9002")
//    .then((res) => {
//         console.log(res);
//    }).catch((err) => {
//         console.log(err);
//    });

// Lecture 8
    // User.updateOne({ name: "Tony" }, {  age: 49 }).then((res) => {
    //     console.log(res);
    // }).catch((err) => {
    //     console.log(err);
    // });

// User.updateMany({ age: { $gte: 48} }, {  age: 55 }).then((res) => {
//     console.log(res);
// }).catch((err) => {
//     console.log(err);
// });


// Lecture 9
// User.findOneAndUpdate({ name: "Tony" }, {  age: 42 }, { new: true })
// .then((res) => {
//     console.log(res);
// }).catch((err) => {
//     console.log(err);
// });

// Lecture 10
// User.deleteOne({ name: "Tony" })
// .then((res) => {
//     console.log(res);
// }).catch((err) => {
//     console.log(err);
// });

// User.findByIdAndDelete("6afdd43e8aac3bdbac1c9005")
// .then((res) => {
//     console.log(res);
// }).catch((err) => {
//     console.log(err);
// });