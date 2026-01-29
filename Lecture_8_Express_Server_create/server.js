import express from 'express'

const app = express()

app.get('/',(req,res)=>{
  
    res.send("This is a home page")
})

app.get('/ram',(req,res)=>{
    
    res.send("and you welcome")
})

const port = 1000
 app.listen(port,()=>console.log(`Express server is running ${port}`))