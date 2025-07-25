const { MongoClient } = require("mongodb");

async function run() {

  const client = new MongoClient(uri);
 
  await client.connect();
 
}
run().catch(console.dir);