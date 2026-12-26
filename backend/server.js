const express = require("express");
const dotenv = require("dotenv");
const app = express();
const cors = require("cors");
const authRoute = require("./routes/authRoutes");
const productRoute=require('./routes/productRoute');
const path =require("path")

const connection = require("./configs/db");
app.use(express.json());
app.use(cors());
dotenv.config();
connection();
app.use('/auth',authRoute);
app.use('/uploads',express.static(path.join(__dirname,"uploads")))
app.use('/product',productRoute);
app.get('/',(req,res)=>{
res.send("express");
})
app.listen(3000,()=>{
    console.log(`server running on http://localhost:3000`);
})