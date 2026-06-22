const express = require("express");
const app =express();
require("dotenv").config();
const dbConnection = require("./config/dbConnection.config");

const instaRouter = require("./routers/instaPost.router");

app.use(express.json());
app.use("/posts", instaRouter);

dbConnection();
app.listen(process.env.PORT,() =>{
console.log(`server up and running ${process.env.PORT}`);
});
