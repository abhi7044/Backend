// Lecture 3

// const express = require("express");
// const app = express();
// const port = 8080;
// const path = require("path");

// app.use(express.urlencoded({ extended: true }));

// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "views"));

// app.set(express.static(path.join(__dirname, "public")));

// app.get("/", (req, res) => {
//     res.send("server working well!");
// })

// app.listen(port, () => {
//     console.log("Listening to port : 8080");
// });

// Lecture 4

// const express = require("express");
// const app = express();
// const port = 8080;
// const path = require("path");

// app.use(express.urlencoded({ extended: true }));

// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "views"));

// app.use(express.static(path.join(__dirname, "public")));

// let posts = [
//     {
//         username : "abhijeet@2003",
//         content : "I love coding"
//     },
//     {
//         username : "abhijeet@2004",
//         content : "Hardwork is important to achieve success"
//     },
//     {
//         username : "abhijeet@704",
//         content : "I got selected for my 1st internship"
//     },
// ];

// app.get("/posts", (req, res) => {
//     res.render("index.ejs", { posts });
// })

// app.listen(port, () => {
//     console.log("Listening to port : 8080");
// });

// Lecture 5
// const express = require("express");
// const app = express();
// const port = 8080;
// const path = require("path");

// app.use(express.urlencoded({ extended: true }));

// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "views"));

// app.use(express.static(path.join(__dirname, "public")));

// let posts = [
//     {
//         username : "abhijeet@2003",
//         content : "I love coding"
//     },
//     {
//         username : "abhijeet@2004",
//         content : "Hardwork is important to achieve success"
//     },
//     {
//         username : "abhijeet@704",
//         content : "I got selected for my 1st internship"
//     },
// ];

// app.get("/posts", (req, res) => {
//     res.render("index.ejs", { posts });
// })

// app.get("/posts/new", (req, res) => {
//     res.render("new.ejs");
// })

// app.post("/posts", (req, res) => {
//     let { username, content } = req.body;
//     posts.push({ username, content });
//     res.send("post request working ");
// });

// app.listen(port, () => {
//     console.log("Listening to port : 8080");
// });

// Lecture 6

// const express = require("express");
// const app = express();
// const port = 8080;
// const path = require("path");

// app.use(express.urlencoded({ extended: true }));

// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "views"));

// app.use(express.static(path.join(__dirname, "public")));

// let posts = [
//     {
//         username : "abhijeet@2003",
//         content : "I love coding"
//     },
//     {
//         username : "abhijeet@2004",
//         content : "Hardwork is important to achieve success"
//     },
//     {
//         username : "abhijeet@704",
//         content : "I got selected for my 1st internship"
//     },
// ];

// app.get("/posts", (req, res) => {
//     res.render("index.ejs", { posts });
// })

// app.get("/posts/new", (req, res) => {
//     res.render("new.ejs");
// })

// app.post("/posts", (req, res) => {
//     let { username, content } = req.body;
//     posts.push({ username, content });
//     res.redirect("/posts");
// });

// app.listen(port, () => {
//     console.log("Listening to port : 8080");
// });

// Lecture 7

// const express = require("express");
// const app = express();
// const port = 8080;
// const path = require("path");

// app.use(express.urlencoded({ extended: true }));

// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "views"));

// app.use(express.static(path.join(__dirname, "public")));

// let posts = [
//     {
//         id: "1a",
//         username : "abhijeet@2003",
//         content : "I love coding"
//     },
//     {
//         id: "2a",
//         username : "abhijeet@2004",
//         content : "Hardwork is important to achieve success"
//     },
//     {
//         id: "3a",
//         username : "abhijeet@704",
//         content : "I got selected for my 1st internship"
//     },
// ];

// app.get("/posts", (req, res) => {
//     res.render("index.ejs", { posts });
// })

// app.get("/posts/new", (req, res) => {
//     res.render("new.ejs");
// })

// app.post("/posts", (req, res) => {
//     let { username, content } = req.body;
//     posts.push({ username, content });
//     res.redirect("/posts");
// });

// app.get("/posts/:id", (req, res) => {
//     let { id } = req.params;
//     let post = posts.find((p) => id === p.id);
//     console.log(post);
//     res.render("show.ejs", { post });
// });

// app.listen(port, () => {
//     console.log("Listening to port : 8080");
// });

// Lecture 8 -----
// const express = require("express");
// const app = express();
// const port = 8080;
// const path = require("path");
// const { v4: uuidv4 } = require("uuid");

// app.use(express.urlencoded({ extended: true }));

// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "views"));

// app.use(express.static(path.join(__dirname, "public")));

// let posts = [
//     {
//         id: uuidv4(),
//         username : "abhijeet@2003",
//         content : "I love coding"
//     },
//     {
//         id: uuidv4(),
//         username : "abhijeet@2004",
//         content : "Hardwork is important to achieve success"
//     },
//     {
//         id: uuidv4(),
//         username : "abhijeet@704",
//         content : "I got selected for my 1st internship"
//     },
// ];

// app.get("/posts", (req, res) => {
//     res.render("index.ejs", { posts });
// })

// app.get("/posts/new", (req, res) => {
//     res.render("new.ejs");
// })

// app.post("/posts", (req, res) => {
//     let { username, content } = req.body;
//     let id = uuidv4();
//     posts.push({ id, username, content });
//     res.redirect("/posts");
// });

// app.get("/posts/:id", (req, res) => {
//     let { id } = req.params;
//     console.log(id);
//     let post = posts.find((p) => id === p.id);
//     if (!post) {
//         return res.status(404).send("Post not found");
//     }
//     console.log(post);
//     res.render("show.ejs", { post });
// });

// app.listen(port, () => {
//     console.log("Listening to port : 8080");
// });

// Lecture 9
// const express = require("express");
// const app = express();
// const port = 8080;
// const path = require("path");
// const { v4: uuidv4 } = require("uuid");
// const cors = require("cors");

// app.use(cors());

// app.use(express.urlencoded({ extended: true }));

// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "views"));

// app.use(express.static(path.join(__dirname, "public")));

// let posts = [
//     {
//         id: uuidv4(),
//         username : "abhijeet@2003",
//         content : "I love coding"
//     },
//     {
//         id: uuidv4(),
//         username : "abhijeet@2004",
//         content : "Hardwork is important to achieve success"
//     },
//     {
//         id: uuidv4(),
//         username : "abhijeet@704",
//         content : "I got selected for my 1st internship"
//     },
// ];

// app.get("/posts", (req, res) => {
//     res.render("index.ejs", { posts });
// })

// app.get("/posts/new", (req, res) => {
//     res.render("new.ejs");
// })

// app.post("/posts", (req, res) => {
//     let { username, content } = req.body;
//     let id = uuidv4();
//     posts.push({ id, username, content });
//     res.redirect("/posts");
// });

// app.get("/posts/:id", (req, res) => {
//     let { id } = req.params;
//     console.log(id);
//     let post = posts.find((p) => id === p.id);
//     if (!post) {
//         return res.status(404).send("Post not found");
//     }
//     console.log(post);
//     res.render("show.ejs", { post });
// });

// app.patch("/posts/:id", (req, res) => {
//     let { id } = req.params;
//     let newContent = req.body.content;

//     let post = posts.find((p) => id === p.id);
//     if (!post) {
//         return res.status(404).send("Post not found");
//     }
//     post.content = newContent;
//     console.log(post);
//     res.send("patch request working");
// });

// app.get("/posts/:id/edit", (req, res) => {
//     let { id } = req.params;
//     let post = posts.find((p) => id === p.id);
//     if (!post) {
//         return res.status(404).send("Post not found");
//     }
//     res.render("edit.ejs", { post});
// })

// app.listen(port, () => {
//     console.log("Listening to port : 8080");
// });

// Lecture 10
// const express = require("express");
// const app = express();
// const port = 8080;
// const path = require("path");
// const { v4: uuidv4 } = require("uuid");
// const cors = require("cors");
// const methodOverride = require("method-override");

// app.use(cors());

// app.use(express.urlencoded({ extended: true }));
// app.use(methodOverride("_method"));

// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "views"));

// app.use(express.static(path.join(__dirname, "public")));

// let posts = [
//     {
//         id: uuidv4(),
//         username : "abhijeet@2003",
//         content : "I love coding"
//     },
//     {
//         id: uuidv4(),
//         username : "abhijeet@2004",
//         content : "Hardwork is important to achieve success"
//     },
//     {
//         id: uuidv4(),
//         username : "abhijeet@704",
//         content : "I got selected for my 1st internship"
//     },
// ];

// app.get("/posts", (req, res) => {
//     res.render("index.ejs", { posts });
// })

// app.get("/posts/new", (req, res) => {
//     res.render("new.ejs");
// })

// app.post("/posts", (req, res) => {
//     let { username, content } = req.body;
//     let id = uuidv4();
//     posts.push({ id, username, content });
//     res.redirect("/posts");
// });

// app.get("/posts/:id", (req, res) => {
//     let { id } = req.params;
//     console.log(id);
//     let post = posts.find((p) => id === p.id);
//     if (!post) {
//         return res.status(404).send("Post not found");
//     }
//     console.log(post);
//     res.render("show.ejs", { post });
// });

// app.patch("/posts/:id", (req, res) => {
//     let { id } = req.params;
//     let newContent = req.body.content;

//     let post = posts.find((p) => id === p.id);
//     if (!post) {
//         return res.status(404).send("Post not found");
//     }
//     post.content = newContent;
//     console.log(post);
//     res.redirect("/posts");
// });

// app.get("/posts/:id/edit", (req, res) => {
//     let { id } = req.params;
//     let post = posts.find((p) => id === p.id);
//     if (!post) {
//         return res.status(404).send("Post not found");
//     }
//     res.render("edit.ejs", { post});
// })

// app.listen(port, () => {
//     console.log("Listening to port : 8080");
// });

// Lecture 11
const express = require("express");
const app = express();
const port = 8080;
const path = require("path");
const { v4: uuidv4 } = require("uuid");
const cors = require("cors");
const methodOverride = require("method-override");

app.use(cors());

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

let posts = [
  {
    id: uuidv4(),
    username: "abhijeet@2003",
    content: "I love coding",
  },
  {
    id: uuidv4(),
    username: "abhijeet@2004",
    content: "Hardwork is important to achieve success",
  },
  {
    id: uuidv4(),
    username: "abhijeet@704",
    content: "I got selected for my 1st internship",
  },
];

app.get("/posts", (req, res) => {
  res.render("index.ejs", { posts });
});

app.get("/posts/new", (req, res) => {
  res.render("new.ejs");
});

app.post("/posts", (req, res) => {
  let { username, content } = req.body;
  let id = uuidv4();
  posts.push({ id, username, content });
  res.redirect("/posts");
});

app.get("/posts/:id", (req, res) => {
  let { id } = req.params;
  console.log(id);
  let post = posts.find((p) => id === p.id);
  if (!post) {
    return res.status(404).send("Post not found");
  }
  console.log(post);
  res.render("show.ejs", { post });
});

app.patch("/posts/:id", (req, res) => {
  let { id } = req.params;
  let newContent = req.body.content;

  let post = posts.find((p) => id === p.id);
  if (!post) {
    return res.status(404).send("Post not found");
  }
  post.content = newContent;
  console.log(post);
  res.redirect("/posts");
});

app.get("/posts/:id/edit", (req, res) => {
  let { id } = req.params;
  let post = posts.find((p) => id === p.id);
  if (!post) {
    return res.status(404).send("Post not found");
  }
  res.render("edit.ejs", { post });
});

app.delete("/posts/:id", (req, res) => {
  let { id } = req.params;
  posts = posts.filter((p) => id !== p.id);
  res.redirect("/posts");
});

app.listen(port, () => {
  console.log("Listening to port : 8080");
});
