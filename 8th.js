// the parameters in a function call, are the function's arguments.
/*
console.log(add(5, 5));
*/

// and if function parameters are the names listed in the function definitioin.

const add= (a,b)=>{
    return a+b;
};
 // module is created 
// now we need to export it to use any where
module.exports=add;

const sub=(a, b) => {
    return a-b;
};


// lets do another
const name="Dependra";
module.exports=name;
module.exports=sub;


// go to 9th



