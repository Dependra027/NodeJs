const http=require("http");
const {type}=require("os");

const server=http.createServer((req,res)=>{
    if(req.url=='/')
    {
        res.end("hello!");
    }
    else if(req.url=='/about')
    {
        res.end("iam in about section");
    }
    else{
        res.writeHead("404",{"content-type":"text/html"});
        res.end("404 file not found");
    }
});

server.listen(8000,() =>
{
    console.log("server running at 8000");
});
