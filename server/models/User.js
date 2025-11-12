import mongoose from "mongoose";

let userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },

  password: {
    type: String,
    required: true,
  },

  role: {
    type: String,
    // enum: ["admin", "coadmin", "user"],
    default: "admin",
  },

  phone: {
    type: String, 
    trim: true,
  },

  profilePicture: {
    type: String, 
  },

  isDefault: {
    type: Boolean,
    default: false,
  }

  //  gallery: [
  //   {
  //     title: { type: String, required: true },
  //     imageUrl: { type: String, required: true },
  //     createdAt: { type: Date, default: Date.now },
  //   },
  // ]
  ,



  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const User = mongoose.model("User", userSchema);
export default User;
