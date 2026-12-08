//########################## This File is used to initialize Dummy Database ###############################

const mongoose = require("mongoose");
const Chat = require("./models/chat.js");


main()
    .then(() => {console.log("MongoDB Connected with Mongoose Successfully!");})
    .catch(err => console.log(err));

async function main(){
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

// ------------------------------------------------------------------------------------------------------------
// #### Saving 1 Document at a time ####

// let chat1 = new Chat({
//     from: "Tristian Tate",
//     to: "Andrew Tate",
//     msg: "Why are you Gay!?",
//     created_at: new Date(),
// });

// chat1.save().then((res) => {
//     console.log(res);
// });


// #### Saving Multiple Documents at a time ####

Chat.insertMany([
    {
        from: "Tristian Tate",
        to: "Andrew Tate",
        msg: "Why are you Gay!?",
        created_at: new Date(),
    },
    {
        from: "Andrew Tate",
        to: "Tristian Tate",
        msg: "I am not a fuckin Gay!",
        created_at: new Date(),
    },
    {
        from: "Tristian Tate",
        to: "Andrew Tate",
        msg: "Okay",
        created_at: new Date(),
    },
    {
        from: "Andrew Tate",
        to: "Tristian Tate",
        msg: "What Okay? Are you Dumbass",
        created_at: new Date(),
    },
    {
        from: "Tristian Tate",
        to: "Andrew Tate",
        msg: "Fuck you..",
        created_at: new Date(),
    },
]);