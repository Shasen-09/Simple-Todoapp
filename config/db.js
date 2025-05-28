const mongoose = require('mongoose');
const colors = require('colors');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URL)
    console.log(`Connected to MongoDB ${mongoose.connection.host}`.bgGreen);


  } catch (err) {
    console.log(`MongoDB error: ${err}`);
  }
}

module.exports = connectDB;