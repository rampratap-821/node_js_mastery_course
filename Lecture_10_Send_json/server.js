import express from 'express'
import path from 'path'

const app = express()

const products =[
    {title:"Iphone 15" , price:150000},
    {title:"Oneplus 12" , price:45000},
    {title:"google pixel" , price:50000}

]

app.get("/",(req,res)=>{

  
    // res.json({
    //     massage:"Fetched all products",
    //     name:"ram",
    //     products:products,
    //     sucess:true
    // })

//  res.send("<h1> This is a html heading</h1>")
const dir = path.resolve()
//console.log("Absolute path = ",dir)

const add = path.join(dir,"./Index.html")
 console.log("add = ",add)
 res.sendFile(add)

})
const port = 1000
 app.listen(port,()=>console.log(`Express server is running ${port}`))