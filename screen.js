const express = require("express");
const cors = require("cors");
const router = express.Router();

const { ObjectId } = require("mongodb");



const client = require("./db");

const collection = client.db("bms").collection("screens");


router.get("/", async (req, res) => {
  const result = await collection.find({}).toArray();
  res.json(result);
});


router.get("/:id", async (req, res) => {
  try {
    const id = new ObjectId(req.params.id.trim());
    const screen = await collection.findOne({ _id: id });
    res.json(screen);
  } catch (err) {
    res.status(400).json({ error: "Invalid ID" });
  }
});


router.post("/", async (req, res) => {
   req.body.theaterId = new ObjectId( req.body.theaterId)
   console.log(req.body)
  const newScreen = req.body;
  const result = await collection.insertOne(newScreen);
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



router.get("/theater/:id", async (req, res) => {
  try {
    const theaterId = new ObjectId(req.params.id.trim());

    const screens = await collection.find({ theaterId: theaterId }).toArray();

    res.json(screens);
  } catch (err) {
    console.error("Error in /theater/:id", err);
    res.status(400).json({ error: "Invalid theater ID" });
  }
});


router.get("/with-theater", async (req, res) => {
  try {
    const data = await collection.aggregate([
      {
        $lookup: {
          from: "theaters",
          localField: "theaterId",
          foreignField: "_id",
          as: "theater"
        }
      },
      { $unwind: "$theater" }
    ]).toArray();

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Aggregation failed" });
  }
});


module.exports = router;
