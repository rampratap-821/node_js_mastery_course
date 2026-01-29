import express from 'express'
import mongoose from 'mongoose';

 const app = express()
 mongoose.connect('mongodb+srv://paswanrambaboo3_db_user:7QBdcQhKrcnjfxxS@cluster0.tdh4a5d.mongodb.net/',{
    dbName:"My_First_Project"
 }).then(()=>console.log("Mongodb connect ....!")).catch((error)=>console.log(error))

 const port = 1000;
 app.listen(port,()=>console.log(`server is running on port ${port}`))