## To Start MongoDB
```
brew services start mongodb/brew/mongodb-community
```

<br>

## Points

- MongoDB stores data in BSON (Binary JSON) format

- BSON supports more data types than JSON

- BSON is machine readable only

<br>

## MongoDB Commands

- To Start : <b>mongosh</b>

- To Display all Databases : <b>show dbs</b>

- To Exit MongoDB : <b>exit</b>, <b>quit</b>

<br>
<hr>
The Flow of storing data

```
Database > Collections > Documents
```

<hr>
<br>

<br>

### To Create and Use a Database
```
use dbName
```

<br>

### To View all Collections inside a Database
```
show collections
```

<br>

### To insert a document in a Collection (If the Collection doesn't exists, it will create it first)
```
db.collection.insertOne({})
db.collection.insertMany( [ {}, {} ] )

e.g.

db.students.insertOne({
    "name" : "Ansh",
    "roll_no" : 20251651039
})
```

<br>

### To get the Data from a Collection
```
db.users.find()     // Gives all Documents

db.users.find( {state: "Haryana"} )     // Returns all Documents that matches this key:value

db.users.findOne( {state: "Haryana"} )      // Returns only 1 Document that matches this key:value
```

<br>

### Query Operators to get Data
```
db.students.find({marks: {$eq: 75}})    // Students having marks == 75

db.students.find({marks: {$gt: 75}})    // Students having marks > 75
```
[To Learn all Operators](https://www.mongodb.com/docs/manual/reference/mql/query-predicates/comparison/)


<br>

### To Update a Document
```
db.student.updateOne( {filter}, {update}, {options} )

db.student.updateMany( {filter}, {update}, {options} )
```
[To Learn More](https://www.mongodb.com/docs/manual/reference/mql/update/field/)


<br>

### For doing Nested Search
```
{
    "name" : "Ansh",
    "id" : "gid4090890",
    "perfomance" : {
        "bench_press" : 100,
        "bicep_curls" : 17.5
    }
}

db.users.find( {"perfomance.bench_press": 100} )
```

<br>

### To Delete Documents
```
db.students.deleteOne({key: value})

db.students.deleteMany({key: value})
```

<br>

### To Delete a Database
```
db.dropDatabase()
```