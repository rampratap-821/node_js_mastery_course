import { log } from 'console';
import {readFile,writeFile,appendFile,mkdir}from 'fs/promises'

//Read file content
const read_File = async (Filename)=>{
    const data = await readFile(Filename,"utf-8")
    console.log(data);
    
}
// read_File("sample.txt")

//writeFile
const write_file = async (Filename,Content)=>{
    await writeFile(Filename,Content)
    console.log("File added sucessfully")
}
// write_file("ram.ai","This is a testing file")


// file mein new content add kerna
const append_File = async (Filename,Content)=>{
    await appendFile(Filename,Content)
    console.log("Extra content added sucessfully")
}
//append_File("ram.ai","rubani pala")

//Create folder
const creatFolder = async(Folder)=>{
    await mkdir(Folder,{recursive:true})
}
creatFolder('src/compent/nodejs')


//src/compent/nodejs