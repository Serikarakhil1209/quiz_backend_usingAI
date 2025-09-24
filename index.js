const express = require("express")
const app = express()
const dotenv = require("dotenv")
const cors = require("cors");
dotenv.config()
const {createDatabase} = require("./Database.config/config.js")
createDatabase()
const authRoute = require("./Routes/auth.route.js")
const resRouter = require("./Routes/quizresponse.route.js")
const submissionRoute = require("./Routes/quiz.submision.route.js")
const quizhistory = require("./Routes/history.route.js")
const retryroute = require("./Routes/retry.quiz.route.js")
const hintRoute = require("./Routes/hint.route.js")
const resubmitRoute = require("./Routes/ReSubmission.route.js")

app.use(express.json())
app.use(express.urlencoded())
app.use(cors())

app.use("/auth", authRoute)

app.use("/quiz",resRouter)
app.use("/submission",submissionRoute)
app.use("/get",quizhistory)
app.use("/retry", retryroute)
app.use("/hint",hintRoute)
app.use("/resubmit",resubmitRoute)

app.use("/",(req,res)=>{
    res.send("eneter correct route ")
})

app.use((err,req,res,next)=>{
    res.status(400).json({
        success: false,
        message: err.message || "some thing mistake happen",
    })
})

app.listen(process.env.port,()=>{
    console.log("server is running " , process.env.port)
})