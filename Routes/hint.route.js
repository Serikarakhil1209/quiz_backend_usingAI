
const express =  require("express")
const Router = express.Router()
const {verifytoken} = require("../Middleware/Tokenverify.js")
const {getHint} = require("../Controller/hint.controller.js")

Router.post("/question",verifytoken,getHint)
    
module.exports = Router