const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();

const url = process.env.MONGO_URL;

const client = new MongoClient(url);

async function connectDB() {
    try {
        await client.connect();
        console.log("✅ Connected to MongoDB");
    } catch (err) {
        console.error(err);
    }
}

connectDB();

app.get("/", (req, res) => {
    res.send("Docker + MongoDB is working!");
});

app.listen(3000, "0.0.0.0", () => {
    console.log("Server running on port 3000");
});
