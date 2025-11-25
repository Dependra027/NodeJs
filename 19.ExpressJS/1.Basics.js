//Express.js is a Node.js framework. It is the most poowerful framework
//It provides you with a simmple API to build websites, web apps and back ends.

const express=require("express");

// to create express application , we need to use express function
const app=express();

// API
// .get= read the data from server
// .post= to create
// .put= to update data
// .delete= delete

// app.get(route, callback)  ,parameters= route/Directory and callback=(req, res)

app.get("/",(req,res)=>{
    res.send("hello from the Express")  // server sending response
});

// the callBack function has 2 parameters, request(req) and response(res).
// the request object(req) represents the http request and has the properties for the request query string, parameters , body, http headers,etc.

//Similarly, the response object represents the http response that the express app sends when it receives an http request.

app.get("/about",(req,res)=>{
    res.send("This is the about section of the express js");
});

// listen incoming request
app.listen(3000,()=>
{
    console.log("listening to port 3000");
});