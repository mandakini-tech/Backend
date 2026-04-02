const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema({
    caption: String,
    image: String
});

module.exports = mongoose.model("Note", noteSchema);
// const mongoose=require('mongoose');
// const noteSchema=new mongoose.Schema({
//     title:String,
//     description:String
// })
// const NoteModel=mongoose.model("Note",noteSchema)

// module.exports=NoteModel;