const mongoose = require('mongoose');

main()
    .then(() => {
        console.log("Connection Successful")
    })
    .catch(err => console.log(err));

    
async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');
}



// ----------------------------------------------------------------------------------

// Defining Schema

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        maxlength: 40
    },
    email: String,
    age: Number
});

// The Schema Validation only validates the data during insertion, it doesn't validates the data
// during updation, lets say we do findByIdAndUpdate() then it will not validate the data and inserts
// as-it-is, if we want to validate data even during updation, then:-

// Add {runValidators: true} in findByIdAndUpdate() method,

// e.g. findByIdAndUpdate( "id", {key : value}, {runValidators: true} )




// Creating Model

// -- Model ------------- Collection --------
const User = mongoose.model("User", userSchema);




// ----------------------------------------------------------------------------------

// Creating an Instance

const user1 = new User({
    name: "Ghost",
    email: "ghost@gmail.com",
    age: 24
});


// Saving it in Database

// user1.save();


// ----------------------------------------------------------------------------------

// Searching and Retreiving Data

User.find({})
    .then((res) => {
        console.log(res);
    })
    .catch((err) => {
        console.log(err);
    });


User.findById('6b16e23518187d1ecf9700cc')
    .then((res) => {
        console.log(res);
    })
    .catch((err) => {
        console.log(err);
    });

// ----------------------------------------------------------------------------------

// Updating The Data

User.updateOne( { name: "Ansh" }, { age: 24 } )
    .then((res) => {
        console.log(res);
    })
    .catch((err) => {
        console.log(err);
    });

User.updateMany( { name: "Ansh" }, { age: 24 } )
    .then((res) => {
        console.log(res);
    })
    .catch((err) => {
        console.log(err);
    });

User.findByIdAndUpdate( "gxhgdchd", { age: 24 } , { new: true } )
    .then((res) => {
        console.log(res);
    })
    .catch((err) => {
        console.log(err);
    });

// ----------------------------------------------------------------------------------

// Deleting the Data

User.deleteOne( { name: "Romeo" } )
    .then((res) => {
        console.log(res);
    })
    .catch((err) => {
        console.log(err);
    });

User.findByIdAndDelete("hjsdjdj");

User.findOneAndDelete( { age: 99 } );