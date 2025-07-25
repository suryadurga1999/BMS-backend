const express = require("express");
const cors = require('cors');
const router = express.Router();

const { ObjectId } = require("mongodb");
const client = require("./db");

const collection = client.db("bms").collection("movies");


router.get("/", async (req, res) => {
    const result = await collection.find({}).toArray()
    res.json(result);
});


router.get('/:id', async (req, res) => {

    const id = new ObjectId(req.params.id);
    const movie = await collection.findOne({ _id: id });
    res.json(movie);




});

router.post("/", async (req, res) => {

    const newMovie = req.body;
    const result = await collection.insertMany(newMovie);
    res.json(result);

});



router.put("/:id", async (req, res) => {

    const movieId = req.params.id;
    const updatedData = req.body;

    const result = await collection.updateOne(
        { _id: new ObjectId(movieId) },
        { $set: updatedData }

    );

    res.json(result);
});




router.delete("/:id", async (req, res) => {

    const id = req.params.id;
    const result = await collection.deleteOne({ _id: new ObjectId(id) });

    res.json(result);
});



const movies = router;


module.exports = movies;












