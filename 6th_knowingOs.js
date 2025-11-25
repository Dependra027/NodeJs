const os=require("os");

//to know your os Archotecture
console.log(os.arch());

// to know your os free memory
const freememory=os.freemem();
console.log(freememory);
// this will give free memory in the form of bytes, 
// so to get it in gb
console.log(`${freememory /1024/1024/1024}`);

// to know total memory
const totalMemory=os.totalmem();
console.log(`${totalMemory /1024/1024/1024}`);

// to know desktop name
console.log(os.hostname());
console.log(os.platform());

//to know version
const version=os.version();
console.log(version);

