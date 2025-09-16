const express = require("express");
const bodyParser = require("body-parser");
const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.set("view engine", "ejs");

let posts = [];
let id = 1;

app.get("/", (req, res) => {
  res.render("index", { posts });
});

app.post("/create", (req, res) => {
  posts.push({ id: id++, title: req.body.title, content: req.body.content });
  res.redirect("/");
});

app.get("/edit/:id", (req, res) => {
  const post = posts.find(p => p.id == req.params.id);
  if (!post) return res.redirect("/");
  res.render("edit", { post });
});

app.post("/edit/:id", (req, res) => {
  const post = posts.find(p => p.id == req.params.id);
  if (post) {
    post.title = req.body.title;
    post.content = req.body.content;
  }
  res.redirect("/");
});

app.get("/delete/:id", (req, res) => {
  const post = posts.find(p => p.id == req.params.id);
  if (!post) return res.redirect("/");
  res.render("delete", { post });
});

app.post("/delete/:id", (req, res) => {
  posts = posts.filter(p => p.id != req.params.id);
  res.redirect("/");
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
