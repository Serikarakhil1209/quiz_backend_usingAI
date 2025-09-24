const express =  require("express")
const Router = express.Router()
const {verifytoken} = require("../Middleware/Tokenverify.js")
const {responseQuiz} = require("../Controller/Response.controller.js")

Router.post("/genrate",verifytoken,responseQuiz)

module.exports = Router