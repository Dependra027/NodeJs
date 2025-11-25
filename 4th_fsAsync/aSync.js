const fs=require("fs");

fs.writeFile("read.txt","Toady is awesome day", (err) => {
    console.log("File is created");
});

//we pass them a function ass an argument - a callback -
// that get called when that task completes.
//the callback has an argument that tells you whether the operation complted successfully.
//now we need to say what to do when fs.writeFile has complted (even is it's nothing), and start checkinf the errors.


// addig new content in Asychronous file
fs.appendFile("read.txt",", Study hard!",(err)=>{
    console.log("the new content is added");
});

// now lets read file
//normally we get buffer data so we use utf-8
fs.readFile("read.txt", "UTF-8", (err,data)=>{
    console.log(data);
});