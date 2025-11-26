import mongoose from 'mongoose';

export const DBConnection = async ()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/LogReg');
        console.log('DB Connected')
    } catch (error) {
        console.log(error)
    }
}