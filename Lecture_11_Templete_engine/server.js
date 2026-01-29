import express from 'express'

const app = express()

app.get('/',(req,res)=>{
    let name = "ram"
    
    const products =[
    {title:"Iphone 15" , price:150000},
    {title:"Oneplus 12" , price:45000},
    {title:"google pixel" , price:50000}

]
    res.render('Index.ejs',{name,products})
})
const port = 1000
app.listen(port,()=>console.log(`Server is running on port = ${port}`))
