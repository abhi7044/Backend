// Lecture 1
// const express = require("express"); //express ko require kar liya gaya hai yaha 
// const app = express();
// const mongoose = require("mongoose");  //here we require mongoose
// const path = require("path");  //here we require path

// after make views folder
// app.set("views", path.join(__dirname, "views"));
// app.set("view engine", "ejs");

// mongoose connection
// main()
//     .then(() => {
//         console.log("connection successful");
//     })
//     .catch(err => console.log(err));
// async function main() {
//     await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
// }

// root route
// app.get("/", (req, res) => {
//     res.send("root is work");
// });

// app.listen(8080, () => {
//     console.log("server is listening on port 8080");
// });

// Lecture 2
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const Chat = require("./models/chat.js");
const methodOverride = require("method-override"); //lecture 9
// Error middleware 
const ExpressError = require("./ExpressError");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public"))); //Lecture 4
app.use(express.urlencoded({ extended: true })); //Lecture 6 --this use when we write req.body for the parsing
app.use(methodOverride("_method")); //Lecture 9

main()
    .then(() => {
        console.log("connection successful");
    })
    .catch(err => console.log(err));
async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

// let chat1 = new Chat({
//     from: "neha",
//     to: "priya",
//     message: "send me your exam sheet", 
//     created_at: new Date()
// });

// chat1.save().then((res) => {
//     console.log(res);
// });

// Lecture 4 ---> Index route
app.get("/chats", async (req, res) => {
    let chats = await Chat.find();
    // console.log(chats);
    res.render("index.ejs", {chats});
});
// 

// Lecture 5
app.get("/chats/new", (req, res) => {
    // Here we test the error middleware
    // throw new ExpressError(404, "Page not found");
    res.render("new.ejs");
})
// 

// Lecture 6
// app.post("/chats", (req, res) => {
//     let { from, to, message } = req.body; // data parse from here
//     let newChat = new Chat({
//         from: from,
//         to: to,
//         message: message,
//         created_at: new Date()
//     });
//     // console.log(newChat);
//     newChat.save()
//     .then(res => {
//         console.log("chat was saved")
//     })
//     .catch((err) => {
//         console.log(err);
//     });
//     res.redirect("/chats");
// });
// // 
// Handle Async error- by using try catch 
app.post("/chats", (req, res, next) => {
    try{
        let { from, to, message } = req.body;
    let newChat = new Chat({
        from: from,
        to: to,
        message: message,
        created_at: new Date()
    });

    newChat.save();
    res.redirect("/chats");
    } catch (err) {
        next(err);
    } 
});
// 

// Using WrapAsync
function asyncWrap(fn) {
    return function(req, res, next) {
        fn(req, res, next).catch((err) => next(err));
    };
}

// New - Show Route firstly for error handle we create next() and than we write the asyncWrap()
app.get("/chats/:id", asyncWrap(async (req, res, next) => {
    let { id } = req.params;
    let chat = await Chat.findById(id);
    if(!chat) {
        return next(new ExpressError(500, "Chat not found")); // asynchronous me by default ye next ko call nhi lagata hai to isme hmko explicitly call karna padega apne next ko 
    }
    res.render("edit.ejs", { chat });
}));

// Lecture 8
app.get("/chats/:id/edit", async (req, res) => {
    let { id } = req.params;
    let chat = await Chat.findById(id);
    res.render("edit.ejs", { chat });
})
// 

// Lecture 9
app.put("/chats/:id", async (req, res) => {
    let { id } = req.params;
    let { message: newMsg } = req.body;
    let updatedchat = await Chat.findByIdAndUpdate(id, { message: newMsg }, { runValidators: true, new: true});
    console.log(updatedchat);
    res.redirect("/chats");
});

// Lecture 10
app.delete("/chats/:id", async (req, res) => {
    let { id } = req.params;
    let deletedChat = await Chat.findByIdAndDelete(id);
    console.log(deletedChat);
    res.redirect("/chats");
});

app.get("/", (req, res) => {
    res.send("root is work");
});

// Mongoose error
const handleValidationErr = (err) => {
    console.log("This was a Validation error. Please follow rules");
    console.dir(err.message);
    return err;
}
app.use((err, req, res, next) => {
    console.log(err.name);
    if(err.name === "ValidationError") {
        handleValidationErr(err);
    }
    next(err);
});

// Here define - Error Handling Middleware
app.use((err, req, res, next) => {
    let { status=500, message="Some Error Occured" } = err;
    res.status(status).send(message);
});

app.listen(8080, () => {
    console.log("server is listening on port 8080");
});