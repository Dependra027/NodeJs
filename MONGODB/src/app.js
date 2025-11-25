const mongoose=require("mongoose");


mongoose.connect("mongodb://localhost:27017/PP").then(()=> console.log("connection successfull..."))
.catch((err)=>console.log(err));


const playlistSchema=new mongoose.Schema(
    {
        name:{
          
            type:String,
            required:true
        },
        ctype:String,
        rollNumber:Number,
        active:Boolean,
        date: {
            type:Date,
            default:Date.now 
        }
    })

  
  const Playlist= mongoose.model("Playlist",playlistSchema);

  const createDocument=async()=>{
    try{
        const playlist=new Playlist({
            name:"Dependra",
            ctype:"backend End",
            rollNumber:56,
            active:true
          })
          
          

         const result=await playlist.save();
          console.log(result);
    }
    catch(err){
        console.log(err);
    }
  }
  

  createDocument();


