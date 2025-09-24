const { quizmodel } = require("../Model/quizquestionschema");
const { runGemini } = require("../utils/gemini.js");

const getHint = async (req, res, next) => {
  try {
    const user = req.user;
    const { quiz_id, questionId } = req.body;


    if(!quiz_id || !questionId){
       return res.status(404).json({ message: "enter question response quiz_id, questionId" });
    }
   
    const quiz = await quizmodel.findOne({ quiz_id });
    if (!quiz) return res.status(404).json({ message: "Quiz not found" });

 
    const question = quiz.quiz.find(q => q.questionId === questionId);
    if (!question) {
        return next({ message: "Quiz or question not found" })
    }

   
    const prompt = `
      You are a helpful quiz assistant.
      Provide a concise hint for this question:
      Question: "${question.questionText}"
      Options: ${JSON.stringify(question.options)}
      Return only the hint as a JSON line: { "hint": "..." }, no extra text.
    `;

    const hintText = await runGemini(prompt);
    
    res.status(200).json({
        hintText
    })


    // res.status(200).json({
    //   quiz_id,
    //   questionId,
    //   
    // });

  } catch (err) {
    console.error("Error getting hint:", err);
    res.status(500).json({ error: "Failed to get hint" });
  }
};

module.exports = { getHint };
