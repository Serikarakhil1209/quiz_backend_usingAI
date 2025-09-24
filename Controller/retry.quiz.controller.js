const { quizmodel } = require("../Model/quizquestionschema");

const retry_quiz = async (req, res, next) => {
  try {
    const user = req.user;
    const { id } = req.params; 
    
    const quiz = await quizmodel.findOne({ quiz_id: id });

    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    
    const sanitizedQuiz = quiz.quiz.map(q => {
      const { correctAnswer, ...rest } = q.toObject ? q.toObject() : q;
      return rest;
    });

    res.status(200).json({
      quiz_id: quiz.quiz_id,
      grade: quiz.grade,
      Subject: quiz.Subject,
      TotalQuestions: quiz.TotalQuestions,
      MaxScore: quiz.MaxScore,
      Difficulty: quiz.Difficulty,
      quiz: sanitizedQuiz, 
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  retry_quiz,
};
