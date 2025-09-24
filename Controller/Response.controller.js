const { runGemini } = require("../utils/gemini.js");
const { quizmodel } = require("../Model/quizquestionschema.js");
const {submissionModel} = require("../Model/quiz.submission.schema.js")
const { v4: uuidv4 } = require("uuid");

const responseQuiz = async (req, res) => {
  try {
    const { grade, Subject, TotalQuestions, MaxScore, Difficulty } = req.body;
    const user = req.user;
  const previousdata = await submissionModel
  .find({ user_id: user.id }).select("score totalQuestions Subject");
  
    const quizId = uuidv4();

    const prompt = `
    please create a quiz in JSON format with just analyz the previous score also if not leave if there prepare question according therir scoor ${previousdata} just analyze :
      quizId: "${quizId}",
      grade: "${grade}",
      subject: "${Subject}",
      difficulty: "${Difficulty}",
      totalQuestions: ${TotalQuestions},
      maxScore: ${MaxScore},

    Each question must have:
      questionId alway question id should q1,q2..
      questionText
      4 options
      correctAnswer
    Return ONLY valid JSON (no explanation, no text outside JSON).
    `;

    const quizData = await runGemini(prompt);

    const newQuiz = new quizmodel({
      user_id: user.id,
      quiz: quizData.questions || quizData.quiz || [],
      quiz_id: quizId,
      grade,
      Subject,
      TotalQuestions,
      MaxScore,
      Difficulty,
    });

    const savedQuiz = await newQuiz.save();

    
    const sanitizedQuiz = savedQuiz.quiz.map(q => {
      const { correctAnswer, ...rest } = q.toObject ? q.toObject() : q;
      return rest;
    });

    res.status(201).json({
      message: "Quiz created successfully",
      quiz: sanitizedQuiz, 
      quiz_id: savedQuiz.quiz_id,
      grade: savedQuiz.grade,
      Subject: savedQuiz.Subject,
      TotalQuestions: savedQuiz.TotalQuestions,
      MaxScore: savedQuiz.MaxScore,
      Difficulty: savedQuiz.Difficulty,
    });

  } catch (err) {
    console.error("Error generating quiz:", err.message);
    res.status(500).json({ error: "Failed to generate quiz" });
  }
};

module.exports = { responseQuiz };
