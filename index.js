const express = require("express");
const cors = require("cors");
require("dotenv").config();
const app = express();
const port = 5000;

app.use(cors())
app.use(express.json());

const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const uri =process.env.MONGODB_URI;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });

    // MONGODB WORK

    const db = client.db("e-commerce");
    const productcollection = db.collection("products");

    // all data golo  asnsi
    app.get("/product", async (req, res) => {
      const cursor = productcollection.find();
      const result = await cursor.toArray();
      res.send(result);
    });
    // product detelas
    app.get("/product/:productId", async (req, res) => {
      const productID = req.params.productId;
      const query = { _id: new ObjectId(productID) };
      const result = await productcollection.findOne(query);
      res.json(result);
    });
    //Edit kora
    app.patch("/product/:productId", async (req, res) => {
      const productID = req.params.productId;
      const updateData = req.body;
      const result = await productcollection.updateOne(
        { _id: new ObjectId(productID) },
        { $set: updateData },
      );
      res.json(result);
    });

    //delted kora
    app.delete("/product/:productId", async (req, res) => {
      const productID = req.params.productId;
      const result = await productcollection.deleteOne({
        _id: new ObjectId(productID),
      });
      res.json(result);
    });
    // data cereate kora
    app.post("/product", async (req, res) => {
      const product = req.body;
      const result = await productcollection.insertOne(product);
      res.json(result);
    });

    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!",
    );
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}

run().catch(console.dir);


app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});


//;
//;