const instaModel = require("../models/instaTask.model");

//get

const fetchPost = async (req, res)=>{
    try{
      const taskInsta = await instaModel.find();
      res.status(201).json(taskInsta);
    }catch(err){
         res.status(500).json({message:"Internal server error"});
    }
};
//post

const createPost =async(req,res)=>{
    try{
        const{title,description,hashtag}=req.body;
        const newPost = await instaModel.create({title,description,hashtag});
        res.status(201).json({message:"Your post got posted successfully"});
    }catch(err){
         res.status(500).json({message:"Internal server error"});
    }
};

//update
const updatePost = async (req , res)=>{
    try{
    const updateTask =await instaModel.findByIdAndUpdate(req.params.id, req.body,{new:true});
    res.status(200).json({message: "your update got updated in post"})
    }
    catch(err){
           res.status(500).json({message:"Internal server error"});
    }
    
};

//delete
const deletePost = async (req , res)=>{
    try{
    await instaModel.findByIdAndDelete(req.params.id, req.body,{new:true});
    res.status(200).json({message: "your post got deleted"});
    }
    catch(err){
           res.status(500).json({message:"Internal server error"});
    }
    
};

module.exports={fetchPost,createPost,updatePost,deletePost};