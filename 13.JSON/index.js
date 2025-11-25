// lets create an object
const bioData={
    name: "Dependra",
    age: 21,
    gender: "Male"
};

// to access
console.log(bioData.name);

// to convert object into json
const jsonData= JSON.stringify(bioData);

console.log(jsonData);
// gives {"name":"Dependra","age":21,"gender":"Male"}

//console.log(jsonData.name);  we cannot access , it wil return undefined

// now to convert json to object
const objData=JSON.parse(jsonData);
console.log(objData);
// gives { name: 'Dependra', age: 21, gender: 'Male' }
