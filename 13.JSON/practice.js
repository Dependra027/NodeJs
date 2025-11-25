// 1. convert to json
// 2. Add into other file
//3 .readfile
// 4.again convert back to object 
// 5. show console

const fs=require("fs");
const bioData={
    name:"Dependra",
    age: 21,
    surname: "Singh"
};

//1
const jsonData=JSON.stringify(bioData);
console.log(jsonData);

//2
fs.writeFile("json1.json", jsonData,(err)=>{
    console.log("done");
});

//3
fs.readFile("json1.json","utf-8",(err, data)=>
{
    console.log(data);

    //4
    const orgdata=JSON.parse(data);
    //5
    console.log(orgdata);
});



