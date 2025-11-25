// 1: Create a folder named it Thapa
// 2: Create a file in it named bio.txt and data into it.
// 3: Add more data into the file at the end of the existing data.
// 4: Read the data without getting the buffer data at first.
// file encoding
// 5: Rename the file name to mybio.txt
// 6: now delete both the file and the folder?

// this is CRUD
// create
// update
// read
// Delete
const fs=require("fs");
fs.writeFileSync("bio.txt","my name is Dependra");
fs.appendFileSync("bio.txt"," Today i am doing the challenge");
const data=fs.readFileSync("bio.txt");
const ordata=data.toString();
console.log(ordata);
fs.renameSync("bio.txt","mybio.txt");

fs.unlinkSync("mybio.txt");
// to delete folder
fs.rmdirSync("Thapa");