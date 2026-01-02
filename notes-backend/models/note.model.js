import mongoose from "mongoose";


const noteSchema = new mongoose.Schema({
    title : String,
    content : String,
    date : {type: Date, default: Date.now}
})


const noteModel = mongoose.model('Note', noteSchema);
export default noteModel;