const express = require("express");
const app = express();
const tasks = require("./routes/tasks");
const connectDb = require("./db/conection");
require("dotenv").config();
const PORT = process.env.PORT 

app.use(express.json())
app.use("/api/v1/tasks",tasks)

const start = async () =>{
    try{
        await connectDb(process.env.LINK) 
        app.listen(PORT,()=>{console.log(`the server is running in ${PORT} port`)})
    }catch(err){
        console.log(err)
    }
}

start()
