import express from 'express';
import connectDB from './data-base/db.js';
import noteModel from './models/note.model.js';
const app = express();
const PORT = 3000;
app.use(express.json());
connectDB();

app.get('/',(req,res)=>{

    res.send('Welcome to the Notes Backend!');
})


app.post('/notes/create', async(req,res)=>{

    const {title, content} = req.body;
    // Here you would typically save the note to the database
    await noteModel.create({title, content});
    res.status(201).send({message: 'Note created successfully'});

});

app.get('/notes', async(req,res)=>{

    const notes = await noteModel.find();
    res.status(200).json({notes});

});

app.patch('/notes/update/:id', async(req,res)=>{

    const noteId = req.params.id;
    const {title, content} = req.body;
    await noteModel.findByIdAndUpdate({
        _id: noteId
    },{

        title: title,
        content: content

    })

    res.status(200).send({message: 'Note updated successfully'});
})

app.delete('/notes/delete/:id', async(req,res)=>{

   const noteId = req.params.id;
   await noteModel.findByIdAndDelete({
    _id: noteId
   })

   res.status(200).send({message: 'Note deleted successfully'});
})


app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
})