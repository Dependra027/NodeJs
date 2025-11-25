// Routing
//"/"=welcome to my home page
// "/about"=welcome to about page
// "/contact"=welcome to contact page
const express=require("express");
const app=express();

app.get("/",(req,res)=>{
    res.send("Welcome to home page");
});

app.get("/about",(req,res)=>{
    res.send("Welcome to about page");
});

app.get("/contact",(req,res)=>
{
    res.send("Welcomr to contact page");
});

app.listen(8000,(req,res)=>{
    console.log("Server running on port number 8000")
})