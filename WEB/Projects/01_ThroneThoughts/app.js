const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Post = require("./models/post");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate")


const MONGO_URL = 'mongodb://127.0.0.1:27017/thronethoughts';

main()
    .then(() => console.log("Connected to DB"))
    .catch(err => console.log(err));

async function main() {
  await mongoose.connect(MONGO_URL);
}


// ===========================================================================================

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname, "/public")));

// ===========================================================================================

// Request Logger
app.use((req, res, next) => {
    const currTime = new Date(Date.now()).toString();
    console.log("---- API CALL ----");
    console.log(req.method, req.hostname, req.path, currTime);
    next();
});

// ===========================================================================================


app.get('/', (req, res) => {
    res.redirect("/posts");
});


// All Posts
app.get('/posts', async (req, res) => {
    const allPosts = await Post.find({});
    res.render("posts/index.ejs", {allPosts});
});

// New Post Form
app.get('/posts/new', (req, res) => {
    res.render("posts/new.ejs");
});

// Show Post
app.get('/posts/:id', async (req, res) => {
    let {id} = req.params;
    const post = await Post.findById(id);
    res.render("posts/show.ejs", {post});
});

// Create New Post
app.post('/posts', async (req, res) => {
    let newPost = new Post(req.body.post);

    await newPost.save();

    res.redirect('/posts');
});

// Edit Post Form
app.get('/posts/:id/edit', async (req, res) => {
    let {id} = req.params;
    const post = await Post.findById(id);
    res.render("posts/edit.ejs", {post});
});

// Update Post
app.put('/posts/:id', async (req, res) => {
    let {id} = req.params;
    await Post.findByIdAndUpdate(id, {...req.body.post});

    res.redirect(`/posts/${id}`);
});

// Delete Post
app.delete('/posts/:id', async (req, res) => {
    let {id} = req.params;
    await Post.findByIdAndDelete(id);
    res.redirect("/posts");
});




app.listen(8080, () => {
    console.log("Server is listening to Port 8080");
});