const express = require("express");
const colors = require("colors");
const cors = require("cors");
const morgan = require("morgan");
const dotenv = require('dotenv');
const connectDB = require("./config/db");

//dot env configuration
dotenv.config();

//DB connection
connectDB();

//rest object
const app = express();

//midllewares 
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

//route
// URl => http://localhost:5000
app.use('/api/v1/auth', require('./routes/authRoute'));
app.use('/api/v1/todo', require('./routes/todoRoute'));
app.use('/api/v1/', require('./routes/testRoute'));
//PORT
const PORT = process.env.PORT || 5000;

//listen
app.listen(PORT, () => {
  console.log(`Server is Running on ${process.env.DEV_MODE} mode on Port no ${PORT}`.yellow.bgMagenta);
})