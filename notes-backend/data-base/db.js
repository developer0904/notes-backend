
import mongoose from 'mongoose';


const connectDB = async ()=>{

    try{
        await mongoose.connect('mongodb+srv://notes_db_user:r0FxLfE0xgVZ2286@cluster0.4gnt6cw.mongodb.net/?appName=Cluster0').
        then(()=>{
            console.log('Connected to MongoDB');
        })
    }catch(err){
        console.error('Error connecting to MongoDB', err);
    }
}

export default connectDB;