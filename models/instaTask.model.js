const mongoose =require("mongoose");
const instaModel = new mongoose.Schema(
    {
        title:{
            type:String,
            require:true
        },
         description:{
            type:String,
            require:true
        },
        hashtag:{
            type:String,
            require:true
        },

    }
);
const postInfo= mongoose.model("post",instaModel)
module.exports= postInfo;