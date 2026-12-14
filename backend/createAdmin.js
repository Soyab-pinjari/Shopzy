const bcrypt= require("bcryptjs");
const connection = require("./configs/db");


const createAdmin =async()=>{
    try {
       await connection();

       const existAdmin = await User.findOne({email:"admin@gmail.com"});

       if(existAdmin) {
        console.log("admin already exist");
        process.exit(0);
       } 

       const hashedPassword = await bcrypt.hash("Admin@123",12);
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