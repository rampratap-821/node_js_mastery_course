import http from 'http'

const server = http.createServer((req,res)=>{
    res.end("you resquested is sucessfully")
})

const port = 1000

server.listen(port,()=> console.log(`server is running port ${port}`))