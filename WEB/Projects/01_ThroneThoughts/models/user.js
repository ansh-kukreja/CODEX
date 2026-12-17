const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const userSchema = new Schema({
    name: String,
    image: {
        type: String,
        default: "https://images.unsplash.com/photo-1515825452884-0de18ec8d031?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        set: (v) => v === "" ?
            "https://images.unsplash.com/photo-1515825452884-0de18ec8d031?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            :
            v,
    },
});

const User = mongoose.model("User", userSchema);
module.exports = User;