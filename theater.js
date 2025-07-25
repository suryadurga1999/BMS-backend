const express = require("express");
const cors = require('cors');
const router = express.Router();

const { ObjectId } = require("mongodb");
const client = require("./db");

const collection = client.db("bms").collection("theaters");



 


    router.get("/", async (req, res) => {
        const result = await collection.find({}).toArray()
        res.json(result);
    });

    router.post("/", async (req, res) => {

        const newTheater = req.body;
        const result = await collection.insertMany(newTheater);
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



const theater = router;
  

module.exports = theater












