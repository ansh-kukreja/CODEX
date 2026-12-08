const express = require("express");
const app = express();
const mongoose = require('mongoose');
const path = require("path");
const Chat = require("./models/chat.js");
const methodOverride = require("method-override");


app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs ");
app.use(express.static('public'));
app.use(express.urlencoded({extended: true})); // Parses "req.body" to readable format
app.use(methodOverride("_method"));


main()
    .then(() => {console.log("DB Connection Successful")})
    .catch(err => console.log(err));


async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

// ================ Creating a Dummy Chat ================

// let chat1 = new Chat({
//     from: "Ansh",
//     to: "Sidhu",
//     msg: "Dil da ni maada",
//     created_at: new Date(),
// });

// chat1.save()
//     .then((res) => {
//         console.log(res);
//     })
//     .catch((err) => {
//         console.log(err);
//     });

// ======================================================== 



app.get('/', (req, res) => {
    res.send('Welcome to My App Ladies and Gentlemen..');
})

app.get('/chats', async (req, res) => {
    let chats = await Chat.find();
    res.render("index.ejs", {chats});
})

app.get('/chats/new', async (req, res) => {
    res.render("new.ejs");
})

app.post("/chats", (req, res) => {
    let { from, to, msg } = req.body;

    let newChat = new Chat({
        from: from,
        msg: msg,
        to: to,
        created_at: new Date(),
    });

    newChat.save()
        .then((res) => {
            console.log("New Chat was Saved");
        })
        .catch((err) => {
            console.log(`Error: New Chat was Not Saved! ${err}`);
        });

    res.redirect("/chats");
});

app.get("/chats/:id/edit", async (req, res) => {
    let {id} = req.params;
    let chat = await Chat.findById(id);
    res.render("edit.ejs", {chat});
});

app.put("/chats/:id", async (req, res) => {
    let {id} = req.params;
    let {new_msg} = req.body;
    let updatedChat = await Chat.findByIdAndUpdate(id, {msg: new_msg}, {runValidators: true, new: true});
    res.redirect("/chats");
});

app.delete("/chats/:id", async (req, res) => {
    let {id} = req.params;
    let response = await Chat.findByIdAndDelete(id);
    res.redirect("/chats");
});


app.listen(8080, () => {
    console.log("App listening on port 8080");
});