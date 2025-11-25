const fs=require("fs");
const http=require("http");
const { type } = require("os");

const server=http.createServer((req, res)=>{
    

    if(req.url=="/")
    {
        res.end("Hello from the home side");
    }
    else if(req.url=="/about"){
        res.end("You are in the about section.");

    }
    else if(req.url=="/contact")
    {
        res.end("You are now in the contact section.");
    }
    // lets create our own api file
    // API is an application programming interface designed for lightweight data interchange (text-based data exchange format) between two computer applications operating on the same hardware device or between different computers in different geographical areas.

    
    else if(req.url=="/userApi")
    {
        fs.readFile(`./userApi.json`,"utf-8",(err, data)=>{
            // console.log(data);
            const objdata=JSON.parse(data);
            console.log(objdata.employee.name);
            //res.end(data); we use this to display full json file.
            res.end(objdata.employee.name);
            
            // we can use res.end(); only one time.
        });


    }
   
    
    else
    {
        res.writeHead("404", {"Content-type":"text/html"}); 
        res.end("404 error page. Page doesnot exist!");
    }

   

});


server.listen(8000,"127.0.0.1",()=>
{
    console.log("listening to the port number 8000");
});

// go to chrome and write := localhost:8000


