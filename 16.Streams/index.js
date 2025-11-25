

const fs=require("fs");
const http=require("http");
const server=http.createServer();
server.on("request",(req,res)=>{
   //old way
   
    //var fs=require("fs");

   // fs.readFile("input.txt","utf-8",(err,data)=>
    //{
      //  if(err)
       // {
       //     return console.error(err);
       //     res.end(data.toString());
       // }
       // else
       // {
       //     res.end(data.toString());
       // }

       //new way

       const rstream=fs.createReadStream("input.txt");

       // when ever we have data available just read it
       rstream.on('data',(chunkdata)=>{
            res.write(chunkdata);
       });

       // now to display, we use end as more data is left
       res.on('end',()=>{
            res.end();
       });

       //to show error
       rstream.on("error",(err)=>{
            console.log(err);
            req.end("file not found");

       });
       
    });



server.listen(8000,"127.0.0.1");