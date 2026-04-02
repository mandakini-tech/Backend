const express = require('express');
const multer = require('multer');
const cors = require('cors');
const NoteModel = require("../models/node.model");
const imagekit = require("./config/imagekit");
const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({ storage: multer.memoryStorage() });

// POST with image + caption
app.post("/posts", upload.single("image"), async (req, res) => {
    try {
        let imageUrl = null;

        if (req.file) {
            const result = await imagekit.upload({
                file: req.file.buffer,
                fileName: req.file.originalname,
            });

            imageUrl = result.url;
        }

        const data = await NoteModel.create({
            caption: req.body.caption,
            image: imageUrl
        });

        res.status(201).json({
            message: "Post created",
            data
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
// GET posts
app.get("/posts", async (req, res) => {
    const data = await NoteModel.find();
    res.json(data);
});
module.exports = app;
// const express=require('express');
// const NoteModel=require("../models/note.model")
// const multer = require('multer');
// const app=express();
// app.use(express.json());
// const notes=[]
// app.post('/notes',(req,res)=>{
//     notes.push(req.body)
//     res.send(201).json({message:"Note added successfully"})
// })
// app.get('/notes',(req,res)=>{
//     res.status(200).json({
//         message:"Notes retrieved successfully",
//         notes:notes
//     })
// })
// app.delete('/notes/:index',(req,res)=>{
//     const index=req.params.index
//     delete notes[index]
//     res.status(200).json({
//         message:"Note deleted successfully"
//     })
// })
// app.patch('/notes/:index',(req,res)=>{
//     const index=req.params.index
//     const description=req.body.description
//     notes[index].description=description
//     res.status(200).json({
//         message:"Note updated successfully",
//     })
// })
// const upload =multer ({storage:multer.memoryStorage()})
// app.post("/posts",async (req,res)=>{
    
// })
// app.get("/posts",async(req,res)=>{
    
// })
// app.delete("/posts/:id",async(req,res)=>{
//     const id=req.params.id
//     await NoteModel.findOneAndDelete({
//         _id:id
//     })
//     res.status(200).json({
//         message:"Note deleted successfully"
//     })
// })
// module.exports=app;
