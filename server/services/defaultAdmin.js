import User from "../models/User.js";
import bcrypt from 'bcrypt';

const DefaulAdmin = async () => {
  try {
    const existingAdmin = await User.findOne({ isDefault: true });
    if (existingAdmin) {
      console.log("Default Admin Already Exists:", existingAdmin.email);
      return;
    }
    const hashedPassword = await bcrypt.hash("sohany@123", 10);
    const admin = await User.create({
      name: "Default Admin",
      email: "sohany@example.com", 
      password: hashedPassword,
      role: "admin",
      phone: "7978966033", 
      profilePicture: "",     
      isDefault: true,

    });
    console.log("Default Admin created:", admin.email);
  } catch (error) {
    console.log({ msg: error });
  }
};

export default DefaulAdmin;


//sohani@example.com