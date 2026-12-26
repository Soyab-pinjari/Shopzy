require("dotenv").config();
const bcrypt= require("bcryptjs");
const connection = require("./configs/db");
const User = require('./model/User')

const createAdmin =async()=>{
    try {
       await connection();
 console.log("db conntected ")
       const existAdmin = await User.findOne({email:process.env.ADMIN_EMAIL});

       if(existAdmin) {
        console.log("admin already exist");
        process.exit(0);
       } 

       const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD,12);
       const admin = await User.create({
        username:"Admin",
        email:"admin@gmail.com",
        password:hashedPassword,
        role:'admin'
       })
       console.log("admin created",admin.email);
       process.exit(0);
  
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
}

createAdmin();