// 1. import all packages
      //Load .env file contents to process.env by default
 require("dotenv").config()
 const express = require("express")
 const cors = require("cors") 
 const routes = require("./routes/allRoutes")
 require("./config/db")
// 2. Create server using express package
const server = express()

// 3. Enable cors
server.use(cors())

// parse json in server
server.use(express.json())

// use route
server.use(routes)

// handling static file/folder
server.use("/uploads",express.static("./uploads"))

// 4. Setup a port number to run server in internet
const PORT = process.env.PORT

// 5. Start the server
server.listen(PORT,()=>{
    console.log("Server started......");
    
})
// handling global errors in server using application specific middleware
server.use((err,req,res,next)=>{
      res.status(500).json(err.message)
}) 
      //resolve in browser : http://localhost:3000/
      server.get('/',(req,res)=>{
        res.status(200).send(`<h1>Server Started!!</h1>`)
      })

      server.post('/',(req,res)=>{
        res.status(200).send("POST REQUEST")
      })