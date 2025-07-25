const express = require("express");
const cors = require('cors');
const router = express.Router();

const { ObjectId } = require("mongodb");
const client = require("./db");

const collection = client.db("bms").collection("shows");


router.get("/", async (req, res) => {
    const result = await collection.find({}).toArray()
    res.json(result);
});




router.get("/bymovie/:id", async (req, res) => {
    const result = await collection.aggregate([
  {
    '$match': {
      'movieId': new ObjectId(req.params.id)
    }
  }, {
    '$lookup': {
      'from': 'screens', 
      'localField': 'screenId', 
      'foreignField': '_id', 
      'as': 'screens'
    }
  }, {
    '$unwind': {
      'path': '$screens'
    }
  }, {
    '$lookup': {
      'from': 'theaters', 
      'localField': 'screens.theaterId', 
      'foreignField': '_id', 
      'as': 'theater'
    }
  }, {
    '$unwind': {
      'path': '$theater'
    }
  }, {
    '$group': {
      '_id': {
        'theaterId': '$theater._id', 
        'theaterName': '$theater.name', 
        'theaterAddress': '$theater.address'
      }, 
      'shows': {
        '$push': {
          'showId': '$_id', 
          'name': '$name', 
          'screenId': '$screen._id', 
          'screenNumber': '$screen.name'
        }
      }
    }
  }, {
    '$project': {
      '_id': 0, 
      'id': '$_id.theaterId', 
      'name': '$_id.theaterName', 
      'address': '$_id.theaterAddress', 
      'shows': 1
    }
  }
]).toArray()
    res.json(result);
});



    
    router.post("/", async (req, res) => {
       req.body.movieId = new ObjectId( req.body.movieId);
        req.body.screenId = new ObjectId( req.body.screenId);
       console.log(req.body);
      const newShow = req.body;
      const result = await collection.insertOne(newShow);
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



const show = router;
  

module.exports = show












