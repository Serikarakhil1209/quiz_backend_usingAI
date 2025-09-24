const express = require("express")
const Router = express.Router()
const {login,signup} = require("../Controller/auth.controller.js")

Router.post("/signup",signup)
Router.post("/login",login)


module.exports = Router