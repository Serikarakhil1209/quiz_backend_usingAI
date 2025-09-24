const { submissionModel } = require("../Model/quiz.submission.schema.js");
const { quizmodel } = require("../Model/quizquestionschema");
const { runGemini } = require("../utils/gemini.js");

const reevaluateQuiz = async (req, res, next) => {
  try {
    const user = req.user;
    const { id } = req.params;
    const { response } = req.body;


    const submission = await submissionModel.findOne({
      quiz_id: id,
      user_id: user.id,
    });
    if (!submission) {
      return res.status(404).json({ message: "Submission not found" });
    }


    submission.responses.forEach(r => {
      if (!r.attempt) r.attempt = 1;
    });

    
    const quizData = await quizmodel.findOne({ quiz_id: id });
    if (!quizData) {
      return res.status(404).json({ message: "Quiz not found" });
    }

   
    const Prompt = `
      You are a quiz evaluator.
      Strictly return JSON only.
      Quiz details:
      questions with options: ${JSON.stringify(quizData.quiz)},
      difficulty level: ${quizData.Difficulty},
      max score: ${quizData.MaxScore},
      grade: ${quizData.grade},
      subject: ${quizData.Subject},
      total questions: ${quizData.TotalQuestions},

      Previous user responses: ${JSON.stringify(response)}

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

    
    const newEvaluation = await runGemini(Prompt);
    console.log("Gemini Evaluation:", newEvaluation);

  
    submission.attempt = submission.attempt ? submission.attempt + 1 : 1;
    
    
    submission.responses.push({
      attempt: submission.attempt,
      submissionresponse: [newEvaluation], 
    });

   
    submission.score = Number(newEvaluation.score);
    submission.feedback = newEvaluation.feedback;

   
    await submission.save();

const data = await submissionModel.findOne({
  quiz_id: id,
  user_id: user.id,
});


if (data) {
  
  const lastResponse = data.responses[data.responses.length - 1];

  const result = {
    quiz_id: data.quiz_id,
    grade: data.grade,
    Subject: data.Subject,
    score: data.score,
    totalQuestions: data.totalQuestions,
    feedback: data.feedback,
    attempt: data.attempt, 
    lastResponse,         
  };

  console.log("Latest Attempt Details ", result);

  res.status(201).json(result)
}



    res.status(200).json({
      message: "Quiz re-evaluated successfully",
      
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "Failed to re-evaluate quiz" });
  }
};

module.exports = { reevaluateQuiz };
