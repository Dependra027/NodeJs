// passing html and json
const express=require("express");
const app=express();

app.get("/",(req,res)=>{
    res.write("<h1>This is the about section</h1>");
    res.write("<h2>This is about page again<h2>");
    res.send();
})

//json
app.get("/about",(req,res)=>
{
    //to make array of objects
    res.json([         //we can use json instead of send
        {
        id:1,
        name:"Dependra",
    },
    {
        id:1,
        name:"Dependra",
    },
    
    {
        id:1,
        name:"Dependra",
    }
]);
});

//the method are identical when an object or array is passed, but res.json() will also convert non-object such as null and undefines , which are not valid JSON.

app.listen(2000,(req,res)=>
{
    console.log("Server running on port 2000");
});