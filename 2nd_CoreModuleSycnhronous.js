const name="dependra";
console.log(name);

// loading module
// fs module
const fs= require("fs");

// accessing 
fs.writeFileSync("read.txt","Welcome to my class");  
// creating new file
// fs.writeFileSync("filename.txt","content to write") = make a file with the content, 
// if file dont exist, it makes the file and then write the content.

fs.writeFileSync("read.txt", "hello Dependra!, welcome to the class");
// if we edit same file , it will remove the previous content and write new content


// append is used to add new content in the previouus file
fs.appendFileSync("read.txt"," how are you , i am fine");

// to read the file
fs.readFileSync("read.txt");
const buffer_data=fs.readFileSync("read.txt");
console.log(buffer_data);

// node.js includes an additional data type called buffer
// Buffer is mainly used to store binary data,
// while reading from file or receiving packets over the network.

/* <Buffer 68 65 6c 6c 6f 20 44 65 70 65 6e 64 72 61 21 2c 20 77 65 6c 63 6f 6d 65 20 74 6f 20 74 68 65 20 63 6c 61 73 73 20 68 6f 77 20 61 72 65 20 79 6f 75 20 ... 11 more bytes> */


// for reading the  file in string instead of buffer
org_data = buffer_data.toString();
console.log(org_data);

// to rename the file
fs.renameSync("read.txt","readwrite.txt");
