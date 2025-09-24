
const express =  require("express")
const Router = express.Router()
const {verifytoken} = require("../Middleware/Tokenverify.js")
const {quiz_result} = require("../Controller/quiz.submision.js")

Router.post("/result",verifytoken,quiz_result)
    
module.exports = Router