import console from 'console'
import http from 'http'

const server = http.createServer((req,res)=>{
   // console.log(req)
    console.log(req.url)
    if(req.url === "/ram"){
       res.end("you resquested is sucessfully")  
    }
   else if (req.url === "/node"){
    res.end("node url sucessfull")
   }
   else{
    res.end("Invalid")
   }
   
})

const port = 1000

server.listen(port,()=> console.log(`server is running port ${port}`))