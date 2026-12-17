const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Post = require("./models/post");
const path = require("path");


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

// ===========================================================================================


app.get('/', (req, res) => {
    res.send("Poop Phisolophers Union");
});

app.get('/posts', async (req, res) => {
    const allPosts = await Post.find({});
    res.render("posts/index.ejs", {allPosts});
});

app.get('/posts/:id', async (req, res) => {
    let {id} = req.params;
    const post = await Post.findById(id);
    res.render("posts/show.ejs", {post});
});


// app.get('/testPost', async (req, res) => {
//     let samplepost = new Post({
//         content: "I think i should learn to not give a fuck",
//     });

//     await samplepost.save();
//     console.log("Sample Post was saved");

//     res.send("Success");
// });


app.listen(8080, () => {
    console.log("Server is listening to Port 8080");
});