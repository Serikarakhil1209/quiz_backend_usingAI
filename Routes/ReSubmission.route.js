const express =  require("express")
const Router = express.Router()
const {verifytoken} = require("../Middleware/Tokenverify.js")
const {reevaluateQuiz} = require("../Controller/Resubmision.controller.js")


Router.post("/quiz/:id",verifytoken,reevaluateQuiz)

module.exports = Router