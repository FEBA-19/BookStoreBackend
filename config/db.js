const mongoose = require("mongoose")
const connectionstring = process.env.DBCONNECTIONSTRING

mongoose.connect(connectionstring).then(res=>{
    console.log("Database connection successful!!");
    
}).catch(err=>{
    console.log("DB connection failed!!");
    console.log(err);
    
})