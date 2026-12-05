import express from  "express"
import mongoose from "mongoose";

const app = express();
const PORT = 9999;

mongoose.connect("mongodb+srv://smekeru:eLfaAmElFUQl0upw@cluster0.sjg5zcf.mongodb.net/")

const userSchema = new mongoose.Schema({
    name: String,
    parola: String
})

const userModel = new mongoose.model('users', userSchema);

app.post("/user-post", (req, res) =>{
    userModel.create({
        name: req.body.name,
        parola: req.body.parola
    });
    res.status().send()
})