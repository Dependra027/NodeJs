// the http.createServer() method includes request and response parameters which is supplied by Node.js.
// the requset object can be used to get information about the current HTTP request
// eg., url,request header, and data.

// the response object can be used to send a response for a current Http request.

// if the response from the HTTP server is supposed to be displayed as html,
// you should includes an http header with the correct content type:

const http=require("http");
const { type } = require("os");

const server=http.createServer((req, res)=>{
    //we can make conditions using if else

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
    // we should also give the condition for the user if it type other thing
    else
    {
        res.writeHead("404", {"Content-type":"text/html"}); // this is to change the value of backend from 200(perfect) to error 400.
        // we need to change this document type to text type then we use Content-type;
        res.end("404 error page. Page doesnot exist!"); 
    }

     // res.end is used to confirm that operation has occured

});
// we need to listen the server

server.listen(8000,"127.0.0.1",()=>
{
    console.log("listening to the port number 8000");
});

// go to chrome and write := localhost:8000

// we can use res.write() , to display th content but , this will not be shown until we use res.end();
