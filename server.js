var express = require("express");
var cors = require("cors");
var path = require("path");
var app = express();

app.use(cors());
var lessons = [
    {
        id: 1,
        subject: 'Mathematics',
        location: 'Wembley',
        price: 20,
        spaces: 5,
        image: 'images/Maths.png'
    },
    {
        id: 2,
        subject: 'English',
        location: 'Harrow',
        price: 18,
        spaces: 5,
        image: 'images/English.jpg'
    },
    {
        id: 3,
        subject: 'Biology',
        location: 'Hendon',
        price: 25,
        spaces: 5,
        image: 'images/Biology.jpg'
    },
    {
        id: 4,
        subject: 'Physics',
        location: 'Colindale',
        price: 28,
        spaces: 5,
        image: 'images/Physics.jpg'
    },
    {
        id: 5,
        subject: 'Chemistry',
        location: 'Finchley',
        price: 25,
        spaces: 5,
        image: 'images/Chemistry.jpg'
    },
    {
        id: 6,
        subject: 'Computer Science',
        location: 'Wembley',
        price: 30,
        spaces: 5,
        image: 'images/Computer Science.jpg'
    },
    {
        id: 7,
        subject: 'Art',
        location: 'Wembley',
        price: 15,
        spaces: 5,
        image: 'images/Art.jpg'
    },
    {
        id: 8,
        subject: 'Football',
        location: 'Brent Cross',
        price: 20,
        spaces: 5,
        image: 'images/Football.jpg'
    },
    {
        id: 9,
        subject: 'Music',
        location: 'Harrow',
        price: 25,
        spaces: 5,
        image: 'images/Music.jpg'
    },
    {
        id: 10,
        subject: 'Dance',
        location: 'Hendon',
        price: 18,
        spaces: 5,
        image: 'images/Dance.jpg'
    },
    {
        id: 11,
        subject: 'Photography',
        location: 'Camden',
        price: 28,
        spaces: 5,
        image: 'images/Photography.jpg'
    },
    {
        id: 12,
        subject: 'Drama',
        location: 'Finchley',
        price: 22,
        spaces: 5,
        image: 'images/Drama.jpg'
    }
]
// Logger middleware
app.use(function (request, response, next) {
    console.log(request.method + " " + request.url);
    next();
});
// Static file middleware
var publicPath = path.resolve(__dirname, "staticFiles");
app.use("/images", express.static(publicPath));

app.get("/lessons", function (request, response) {
    response.json(lessons);
});

app.use(function (request, response) {
    response.status(404).send("Page Not Found!");
});

app.listen(3000, function () {
    console.log("App started on port 3000");
});