const express = require("express");
const dotenv = require("dotenv");
const app = express();
const cors = require("cors");
const authRoute = require("./routes/authRoutes");
const connection = require("./configs/db");
app.use(express.json());
app.use(cors());
dotenv.config();
connection();
app.use('/auth',authRoute);
app.get('/',(req,res)=>{
res.send("express");
})
app.listen(3000,()=>{
    console.log(`server running on http://localhost:3000`);
})