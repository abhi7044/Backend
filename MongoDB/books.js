// Lecture 11
const mongoose = require('mongoose');


main()
    .then(() => { // if connection is successful promise will be resolved and then block will be executed -- here we use promise chaining
        console.log("connection successful");
})
.catch(err => console.log(err));

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/amazon");
}

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        maxLength: 20,
    },
    author : {
        type: String,
    },
    price : {
        type: Number, 
        min: [1, "Price is too low"], // here we can also pass a custom error message
    },
    discount : {
        type: Number,
        default: 0,
    },
    category : {
        type: String,
        enum: ["fiction", "non-fiction", "comics"],
    },
    genre : [String],
});

const Book = mongoose.model('Book', bookSchema); // here collection is created in the database

// let book1 = new Book({
//     title: "Marvel Comics",
//     price: 100,
//     genre: ["action", "adventure"],
// });
// book1.save().then((res) => {
//     console.log(res);
// }).catch((err) => {
//     console.log(err);
// });

// Lecture 13
Book.findByIdAndUpdate("6afe04a9a6c6ad6014a1d558", {price: -500}, 
    { runValidators: true })
.then((res) => {
    console.log(res);
}).catch((err) => {
    console.log(err.errors.price.properties.message); // here we can access the custom error message
});