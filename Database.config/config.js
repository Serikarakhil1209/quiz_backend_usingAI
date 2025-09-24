const mongoose = require("mongoose")

async function createDatabase(){

try {
    await mongoose.connect("mongodb+srv://serikarakhil5:yOvAwausiS7FXLyp@newtodo.r1k3nrx.mongodb.net/" , {dbName:"quiz"} )
    console.log("data Base is created ")
  
} catch (error) {
    console.log(error)
}

}

module.exports = {
    createDatabase
}