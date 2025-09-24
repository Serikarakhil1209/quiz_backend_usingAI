
const express =  require("express")
const Router = express.Router()
const {verifytoken} = require("../Middleware/Tokenverify.js")
const {findhistory} = require("../Controller/quiz.history.js")

Router.get("/history",verifytoken,findhistory)
    
module.exports = Router