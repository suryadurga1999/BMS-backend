const express = require("express");
const cors = require('cors');
const client = require("./db");

const movies = require("./movie");

const user = require("./users");

const theater = require("./theater");

const booking = require("./bookings");

const screen = require("./screen");

const show = require("./shows");

const seat = require("./seats");

const banner = require("./banner")






const app = express();
app.use(cors());
app.use(express.json());


 
app.get("/", (req, res) => res.send("hello world"));



 
 
app.use("/movies",movies);

app.use("/users",user);

 
app.use("/theaters",theater);

app.use("/bookings",booking);

app.use("/screens",screen);

app.use("/shows",show);

app.use("/seats",seat); 

app.use("/banners",banner);


app.listen(3000, () => {
  console.log("Server is running on port 3000");
});



