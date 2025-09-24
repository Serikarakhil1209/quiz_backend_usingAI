const mongoose = require("mongoose")

const authschem =  new mongoose.Schema({
 name : {
    type:String,
    required:true,
 },
 email : {
    type : String,
    required : true,
    unique : true
 },
 password :{
    type : String,
    required : true
 },
 Date :{
  type : Date,
  default : Date.now
 }
}
)

const usermodel = mongoose.model("userdata",authschem) 

module.exports = {
    usermodel
}