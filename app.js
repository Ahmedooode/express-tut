const express = require("express");
const mongoose = require("mongoose");
const Blog = require("./models/blog");
const User = require("./models/users");

// express app
const app = express();

// connect to mongodb

const dbURI =
  "mongodb+srv://ahmedooode:16121999Ahmed_Ehab@node-learn.ux4dwu5.mongodb.net/";
mongoose
  .connect(dbURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then((result) => app.listen(3000))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// register view engine
app.set("view engine", "ejs");

// mongoose and mongo sandbox routes
app.get("/add-blog", (req, res) => {
  const blog = new Blog({
    title: "new blog 2",
    snippet: "about my new blog 2",
    body: "more about my new blog 2",
  });
  blog
    .save()
    .then((result) => {
      res.send(result);
    })
    .catch((err) => {
      console.log(err);
    });
});

app.get("/all-blogs", (req, res) => {
  Blog.find()
    .then((result) => {
      res.send(result);
    })
    .catch((err) => {
      console.log(err);
    });
});

// user routes
app.get("/add-user", (req, res) => {
  const newUser = new User({
    name: "Ahmed Ehab",
    email: "ahmed@gmail.com",
  });
  newUser.save().then((result) => res.send(result));
});

// get all users
app.get("/all-users", (req, res) => {
  User.find()
    .then((users) => res.send(users))
    .catch((err) => console.log(err));
});

// middleware & static files

app.get("/", (req, res) => {
  res.render("index");
});

app.get("/about", (req, res) => {
  res.render("about");
});

app.get("/about-us", (req, res) => {
  res.redirect("/about");
});

// 404 page
app.use((req, res) => {
  res.status(404).render("404");
});
