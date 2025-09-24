const mongoose = require("mongoose");

const quizschema = mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "userdata"
  },
  quiz: {
    type: Array, 
    required: true
  },
  quiz_id: {
    type: String,
    required: true,
    unique: true
  },
  grade: {
    type: String
  },
  Subject: {
    type: String
  },
  TotalQuestions: {
    type: Number
  },
  MaxScore: {
    type: Number
  },
  Difficulty: {
    type: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const quizmodel = mongoose.model("quizdata", quizschema);

module.exports = { quizmodel };
