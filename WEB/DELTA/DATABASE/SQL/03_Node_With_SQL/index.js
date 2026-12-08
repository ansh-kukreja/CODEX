const { faker } = require('@faker-js/faker');
const mysql = require("mysql2");
const express = require("express");
const app = express();


const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'node_sql_app',
  password: 'idontlikesql90'
});


// ========= FOR INSERTING FAKE DATA ============

// let getRandomUser  = () => {
//   return [
//     faker.string.uuid(),
//     faker.internet.username(),
//     faker.internet.email(),
//     faker.internet.password(),
//   ];
// }

// let q = "INSERT INTO user (id, username, email, password) VALUES ?";

// let users = [];

// for(let i=1; i<=100; i++){
//     users.push(getRandomUser());
// }


// try{
//     connection.query( q, [users], (err, result) => {
//             if(err) throw err;
//             console.log(result);
//         }
//     );
// }
// catch(err){
//     console.log(err);
// }

// connection.end();

// =================================================================



app.get("/", (req, res) => {

  let q = `SELECT count(*) FROM user`;

  try{
      connection.query( q, (err, result) => {
              if(err) throw err;
              console.log(result);
              res.send(result[0]["count(*)"]);
          }
      );
  }
  catch(err){
      console.log(err);
      res.send("Something went wrong :)");
  }

});


app.listen(8080, () => {
  console.log("Server listening on PORT: 8080");
});
