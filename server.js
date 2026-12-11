var express = require("express");
var cors = require("cors");
var path = require("path");
var app = express();
require("dotenv").config({ path: "./config.env" });

const { MongoClient } = require("mongodb");

const uri = process.env.MONGODB_PREFIX +
    process.env.MONGODB_USERNAME + ":" +
    process.env.MONGODB_PASSWORD +
    process.env.MONGODB_URL;

const client = new MongoClient(uri);
const db = client.db("SpaceForSkills");

app.use(cors());

// Logger middleware
app.use(function (request, response, next) {
    console.log(request.method + " " + request.url);
    next();
});
// Static file middleware
var publicPath = path.resolve(__dirname, "staticFiles");
app.use("/images", express.static(publicPath));

app.get("/lessons", async function (request, response) {
    let collection = await db.collection("Lessons");
    let results = await collection.find({}).toArray();
    response.send(results);
});

app.use(function (request, response) {
    response.status(404).send("Page Not Found!");
});

app.listen(3000, function () {
    console.log("App started on port 3000");
});