"use strict";
const dns = require('node:dns');
dns.setDefaultResultOrder('ipv4first'); 
dns.setServers(['8.8.8.8', '1.1.1.1']);
const express = require("express"); 
const portNumber = 3000;
const scores = require("./routes/scores");
const app = express(); 
const path = require("path");
app.set("view engine", "ejs");
app.set("views", path.resolve(__dirname, "templates"));
app.use(express.static(path.join(__dirname, "public")));
const mongoose = require("mongoose");
const Score = require("./routes/model/Score.js");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/scores", scores);
const { MongoClient, ServerApiVersion } = require("mongodb");
const databaseName = "FinalProject";
const collectionName = "userScores";
require("dotenv").config({
   path: path.resolve(__dirname, "templates/.env"),
});
const uri = process.env.MONGO_CONNECTION_STRING;
const client = new MongoClient(uri, { serverApi: ServerApiVersion.v1 });

app.get("/", (request, response) => {
   response.render("guesslefm", {});
});

app.post("/save-score", (request, response) => {
   (async() => {
      try {
         await client.connect();
         const database = client.db(databaseName);
         const collection = database.collection(collectionName);
         const user = request.body.user;
         const score = request.body.score;

         const exists = await collection.findOne( {user: user});
         if (exists) {
            await collection.updateOne({ user: user }, {$inc: { score : score }});
         } else {
            const userobj = { user: user, score: score };
            let result = await collection.insertOne(userobj);
         }
      } catch (e) {
         console.error(e);
      } finally {
         await client.close();
      }
    })();
});

app.listen(portNumber);