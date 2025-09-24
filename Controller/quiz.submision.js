const { quizmodel } = require("../Model/quizquestionschema");
const { submissionModel } = require("../Model/quiz.submission.schema.js");
const { usermodel } = require("../Model/authschema.js");
const { runGemini } = require("../utils/gemini.js");

const quiz_result = async (req, res, next) => {
  try {
    const { quiz_id, response } = req.body;
    const user = req.user;

    const user_data = await usermodel.findOne({ _id: user.id });
    console.log("Sending results to:", user_data.email);

    const quizData = await quizmodel.findOne({ quiz_id });
    if (!quizData) {
      return next({ message: "No quiz found" });
    }

    const previousAttempts = await submissionModel.countDocuments({
      quiz_id,
      user_id: user.id,
    });
    const attemptNumber = previousAttempts + 1;

    const Prompt = `
      You are a quiz evaluator. 
      Strictly return a JSON object only, no explanation or text.

      Given quiz details:
      questions with options: ${JSON.stringify(quizData.quiz)},
      difficulty level: ${quizData.Difficulty},
      max score: ${quizData.MaxScore},
      grade: ${quizData.grade},
      subject: ${quizData.Subject},
      total questions: ${quizData.TotalQuestions},

      User responses: ${JSON.stringify(response)}

      Return JSON in this exact format:
      {
        "responses": [
          {
            "questionId": "string",
            "question": "string",
            "options": ["A","B","C","D"],
            "correctAnswer": "string",
            "userAnswer": "string",
            "isCorrect": true/false
          }
        ],
        "score": number,
        "feedback": ["string","string"]
      }
    `;

    
    const evaluation = await runGemini(Prompt);
    console.log("evaluation in controller:", evaluation);

    
    const structuredResponses = {
      attempt: attemptNumber,
      submissionresponse: [evaluation]  
    };

    const save_in_data_base = await submissionModel.create({
      quiz_id,
      user_id: user.id,
      responses: [structuredResponses],
      grade: quizData.grade,
      Subject: quizData.Subject,  
      score: Number(evaluation.score),
      totalQuestions: quizData.TotalQuestions,
      feedback: evaluation.feedback,
      attempt: attemptNumber,
    });

    res.status(200).json({
      quiz_id: save_in_data_base.quiz_id,
      responses: save_in_data_base.responses[0],
      grade: save_in_data_base.grade,
      Subject: save_in_data_base.Subject,
      score: save_in_data_base.score,
      totalQuestions: save_in_data_base.totalQuestions,
      feedback: save_in_data_base.feedback,
    });
  } catch (err) {
    console.error("Error in quiz in :", err);
    res.status(500).json({ error: "Failed to evaluate quiz" });
  }
};

module.exports = { quiz_result };
