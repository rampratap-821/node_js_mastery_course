import express from 'express'
//C - Crude - Post(method)
//R - Read - get(method)
//U - Update - Put(method)
//D - Delete - Delete(method)


const app = express()

app.get("/",(req,res)=>{
    res.send("crud operation is sucessfull")
})

app.post("/ram",(req,res)=>{
   
})
const port = 1000
app.listen(port,()=>console.log(`server is running ${port}`))