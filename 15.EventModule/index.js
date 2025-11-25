//Event Module
// Node.js has built-in module, called Events.
// where u can create-, fire-, and listen for- your own events.

// we need to create a class
const EventEmitter=require("events");

//we need to create an object
const event=new EventEmitter();

//lets emitt an event
//example 1- Registring for the event to be  fired  only one time using once


// now we need to write function which will work for the line 22
event.on("sayMYName", ()=>{
    console.log("your name is Dependra");

});


event.emit("sayMYName");
// the concept is quite simple: emitter objects emit named that cause previously registered listeners to be called. So, an emitter object basically has two main features:
//Emitting name events.
//Registering and unregistering listener functions.


//Example 2 - create an event emitter instance and register a couple of callbacks

event.on("myName",()=>{
    console.log("Dependra");
});
event.on("myName",()=>{
    console.log("Dependra");
});
event.on("myName",()=>{
    console.log("Dependra");
});
event.on("myName",()=>{
    console.log("Dependra");
});

event.emit("myName");

//example 3-Registring for the event with callback parameters


event.on("checkPage",(sc,msg)=>{
    console.log(`status code is ${sc} and the page is ${msg}`);
});

event.emit("checkPage",200,"ok");