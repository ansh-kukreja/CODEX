## MongoDB Terminal Commands

```
mongosh     // To Start Mongo Shell

show dbs        // To See all Databases list

use db_name     // To Select a Database

show collections        //  To View all Collections in a Database

db.collection.find()        // To View all Items in a Collection

```




<br>
<br>

## To Connect App with MongoDB

```
const mongoose = require('mongoose');

const MONGO_URL = 'mongodb://127.0.0.1:27017/DATABASE_NAME';

main()
    .then(() => console.log("Connected to DB"))
    .catch(err => console.log(err));

async function main() {
  await mongoose.connect(MONGO_URL);
}
```




<br>
<br>

## To Delete all Posts Data and Re-Create Dummy Posts

```
cd init

node index.js
```




<br>
<br>

## To Setup EJS

```
const path = require("path");

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
```

- Create "views" Folder

```
e.g.
res.render("posts/index.ejs", {allPosts});
```




<br>
<br>

## To make "req" object readable
```
app.use(express.urlencoded({extended: true}));
```

