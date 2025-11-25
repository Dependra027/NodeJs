// we have to do the same as we done in ist challenge but using asyn

const fs=require("fs");
fs.writeFile("bio.txt","Hy this my second challenge",(err)=>{
    console.log("The file is created.");
});
fs.appendFile("bio.txt",", yehhhh...!",(err)=>{
    console.log("File appended");
});
fs.readFile("bio.txt","utf-8",(err,data)=>{
    console.log(data);
});

fs.rename("bio.txt","mybio.txt",(err)=>{
    console.log("renamed");
});