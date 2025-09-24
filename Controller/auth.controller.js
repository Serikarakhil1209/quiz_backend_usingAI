const {usermodel} = require("../Model/authschema.js") 
const bcrypt = require("bcrypt")
const dotenv = require("dotenv")
dotenv.config()
const jwt = require("jsonwebtoken")

const signup = async(req, res , next)=>{
  try {
    const {name , email , password} = req.body
    // console.log(name,email,password)

    const find_user = await usermodel.findOne({
       email
    })
   
    if(find_user){
      return next({message:"email already Precent"})
    }

    hashed_password = await bcrypt.hash(password,12)
    console.log(hashed_password)
    
    const data =  new usermodel({
       name ,
       email,
       password:hashed_password
     })
    const user = await data.save()
    res.send("suessfully signed")
  } catch (error) {
    next(error)
  }
}

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user_by_email = await usermodel.findOne({ email });
    console.log(user_by_email)

    if (!user_by_email) {
      return next({
        message: "User not found",
      });
    }
    console.log("entering here ")
    const verify_password = await bcrypt.compare(password, user_by_email.password);
    console.log(verify_password)

    if (!verify_password) {
      return next({
        message: "Invalid password",
      });
    }

    const token = jwt.sign(
      { id: user_by_email._id },
      process.env.secret_key,
      { expiresIn: "1h" } 
    );

    res.send({
      message: "Login successful",
      token,
      user: user_by_email,
    });
  } catch (error) {
    next(error);
  }
};


module.exports = {
    login ,
    signup
}