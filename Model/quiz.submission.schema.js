const mongoose = require("mongoose");

const SubmissionSchema = new mongoose.Schema(
  {
    quiz_id: { type: String, required: true },
    user_id: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    responses: [
      {
        attempt: { type: Number, required: true },
        submissionresponse: [
          { type: mongoose.Schema.Types.Mixed } 
        ]
      }
    ],

    grade: { type: String },
    Subject: { type: String },  

    score: { type: Number, required: true },
    totalQuestions: { type: Number, required: true },

    feedback: [{ type: String }],

    attempt: { type: Number, default: 1 }
  },
  { timestamps: true }
);

const submissionModel = mongoose.model("Submission", SubmissionSchema);

module.exports = { submissionModel };
