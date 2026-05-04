const express = require('express');
const router = express.Router();

const Score = require("./model/Score.js");

const path = require("path");

const mongoose = require("mongoose");
require("dotenv").config({
   path: path.resolve(__dirname, "templates/.env"),
});

router.get("/", (request, response) => {
    response.render("options", {});
})

router.get("/getScore", (request, response) => {
    response.render("getScore", {});
});

router.get("/displayScore", (request, response) => {
    let score;
    (async () => {
        try {
            await mongoose.connect(process.env.MONGO_CONNECTION_STRING);
            const obj = await Score.find({user: request.query.user});
            score = obj[0].score; 
            mongoose.disconnect();
        } catch (err) {
            console.error(err);
        }
        response.render("displayScore", {score: score});
    })();
});

router.get("/deleteScore", (request, response) => {
    response.render("deleteScore", {});
});

router.post("/processDelete", (request, response) => {
    (async () => {
        try {
            await mongoose.connect(process.env.MONGO_CONNECTION_STRING);
            const result = await Score.deleteOne({ user: request.body.user });
            mongoose.disconnect();
        } catch (err) {
            console.error(err);
        }
        response.render("processDelete", { user: request.body.user });
    })();
});


module.exports = router;