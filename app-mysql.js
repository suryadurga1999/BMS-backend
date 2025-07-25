const express = require("express");
const connection = require("./mysql");
 
const app = express();

 

app.get("/", async (req, res) => {  
      
  connection.query('SELECT * FROM movies WHERE id = 1', (err, results) => {
  if (err) throw err;
 res.json(results)
});
 
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});

