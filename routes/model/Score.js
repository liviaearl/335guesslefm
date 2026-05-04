const mongoose = require("mongoose");

const scoresSchema = new mongoose.Schema({
   user: {
      type: String,
      required: true
   },
   score: {
      type: Number,
      required: true
   }
}, {collection: "userScores"});

const Score = mongoose.model("Score", scoresSchema);
module.exports = Score;