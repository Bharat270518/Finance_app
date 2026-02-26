import mongoose from 'mongoose';

const connectDB = async () => {

  const url = process.env.MONGO_URI as string;

  if(!url){
    throw new Error('Please provide MONGO_URI in the enviroment variables');
  }
  try {
    // Force string type for TS safety
    await mongoose.connect(url,{
      dbName: 'finance-app',
    });
    console.log('MongoDB Connected');
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};
export default connectDB;