import express from 'express'


const app = express()
app.use(express.urlencoded({extended:true}))

app.get('/',(req,res)=>{
    res.render(`index.ejs`)
})
 app.post('/form_submit',(req,res)=>{
    console.log(req.body)
    res.json({
        massage:"hi bro",
        sucess:true
        
    })
 })
const port = 1000
app.listen(port,()=>console.log(`server is running on port ${port}`))