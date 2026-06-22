const express = require("express");
const instaRouter = express.Router();

const instaTaskController = require("../controllers/instaTask.controller")

instaRouter.get("/",instaTaskController.fetchPost);
instaRouter.post("/create",instaTaskController.createPost);
instaRouter.put("/:id",instaTaskController.updatePost);
instaRouter.delete("/:id",instaTaskController.deletePost);

module.exports =instaRouter;