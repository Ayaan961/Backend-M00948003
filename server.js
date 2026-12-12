var express = require("express");
var cors = require("cors");
var path = require("path");
var app = express();
require("dotenv").config({ path: "./config.env" });

const { MongoClient, ObjectId } = require("mongodb");

const uri = process.env.MONGODB_PREFIX +
    process.env.MONGODB_USERNAME + ":" +
    process.env.MONGODB_PASSWORD +
    process.env.MONGODB_URL;

const client = new MongoClient(uri);
const db = client.db("SpaceForSkills");

app.use(cors());
app.use(express.json());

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

// Search lessons
app.get("/search", async function (request, response) {
    let search = String(request.query.q || "").toLowerCase().trim();

    let collection = await db.collection("Lessons");
    let lessons = await collection.find({}).toArray();

    let results = lessons.filter(lesson =>
        lesson.subject.toLowerCase().includes(search) ||
        lesson.location.toLowerCase().includes(search) ||
        String(lesson.price).includes(search) ||
        String(lesson.spaces).includes(search)
    );

    response.send(results);
});

// Retrieve all teachers
app.get("/teachers", async function (request, response) {
    let collection = await db.collection("Teachers");
    let results = await collection.find({}).toArray();
    response.send(results);
});

// Count purchased spaces for a lesson
app.get("/enrolment/:lessonid", async function (request, response) {
    let lessonid = Number(request.params.lessonid);
    let collection = await db.collection("Orders");
    let orders = await collection.find({}).toArray();

    let enrolment = 0;

    for (let order of orders) {
        enrolment += order.lessonIDs.filter(id => id === lessonid).length;
    }

    response.send({ lessonid: lessonid, enrolment: enrolment });
});

// Save customer orders to MongoDB
app.post("/orders", async function (request, response) {
    var body = request.body;
    let collection = await db.collection("Orders");
    let result = await collection.insertOne(body);
    response.send(result);
});

// Update lesson information
app.put("/lessons/:_id", async function (request, response) {
    let collection = await db.collection("Lessons");
    let tempid = request.params._id;

    const query = { _id: new ObjectId(tempid) };
    const updates = {
        $set: request.body
    };

    let result = await collection.updateOne(query, updates);
    response.send(result);
    console.log(result);
});

app.use(function (request, response) {
    response.status(404).send("Page Not Found!");
});

const port = process.env.PORT || 3000;

app.listen(port, function () {
    console.log("App started on port " + port);
});