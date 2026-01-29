import path from "path";


const fullPath = path.join("/Path","index.py","file.java")
//console.log("files join = ",fullPath)

const absolutePath = path.resolve()
// console.log(absolutePath)


// extention name
const extram = path.extname("resume.pdf")
console.log("extram = ",extram)
if(extram == ".pdf"){
console.log("ok")
}
else{
    console.log("not supported")
}