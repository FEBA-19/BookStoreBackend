const users = require("../models/userModel")
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken")

// register
exports.registerController = async (req,res)=>{
    console.log("inside Register Controller");
    console.log(req.body);
    const {username,email,password}=req.body
    // check email is in DB
    const existingUser = await users.findOne({email})
    //   if present - send response - please login
    if(existingUser){
        res.status(409).json("User Already Exists...Please Login!!")
    }else{
      // else - add details to DB, response as newly added details
      let encryptedPassword = await bcrypt.hash(password,10)
      const newUser = await users.create({username,email,password:encryptedPassword})
      res.status(201).json(newUser)
    }
    
    
    // res.status(201).json("Register Request Received...")    
}
// login
exports.loginController = async (req,res)=>{
    console.log("inside login Controller");
    const {email,password}=req.body
    // check email is in DB
    const existingUser = await users.findOne({email})
    
    if(existingUser){
        //   if present - check password
        const isPasswordMatch = await bcrypt.compare(password,existingUser.password)
        if(isPasswordMatch){
            const token = jwt.sign({userMail:email,role:existingUser.role},process.env.JWTSECRET)
            res.status(200).json({
                user:existingUser,token
            })
        }else{
            res.status(409).json("Password Doesn't Match!!")
        }   
    }else{
      res.status(409).json("Invalid Email...Please Register to access!!")
    }  
}

// google login controller
exports.googleLoginController = async (req,res)=>{
    console.log("inside googlelogin Controller");
    const {email,password,username,picture}=req.body
    // check email is in DB
    const existingUser = await users.findOne({email})
    if(existingUser){
        const token = jwt.sign({userMail:email,role:existingUser.role},process.env.JWTSECRET)
        res.status(200).json({
            user:existingUser,token
        })
    }else{
        // if not present register user
        let encryptedPassword = await bcrypt.hash(password,10)
        const newUser = await users.create({username,email,password:encryptedPassword,picture})
        const token = jwt.sign({userMail:newUser.email,role:newUser.role},process.env.JWTSECRET)
        res.status(200).json({user:newUser,token})
    }  
}

// user/admin edit controller
exports.userEditController = async(req,res)=>{
    console.log("inside userEditController");
    console.log(req.file);
    console.log(req.payload);
    console.log(req.params);
    
    const {id} = req.params
    const email = req.payload
    const {username,password,bio,picture,role} = req.body
    console.log(req.password);
    const encryptedPassword = await bcrypt.hash(password,10)
    const updatePicture = req.file ? req.file.filename : picture
    const updateUser = await users.findByIdAndUpdate({_id:id},{username,email,password:encryptedPassword,picture:updatePicture,bio,role},{new:true})
    res.status(200).json(updateUser)

    
}


// get all users except admin
exports.getAllUsersController = async(req,res)=>{
    console.log("inside getAllUsersController");
    const allUsers = await users.find({role:{$ne:"admin"}})
    res.status(200).json(allUsers)
}