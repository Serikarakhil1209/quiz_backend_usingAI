const express =  require("express")
const Router = express.Router()
const {verifytoken} = require("../Middleware/Tokenverify.js")
const {retry_quiz} = require("../Controller/retry.quiz.controller.js")

Router.get("/quiz/:id",verifytoken,retry_quiz)

module.exports = Router