import express from 'express';
import bcrypt from 'bcrypt';
import User from '../models/User.js';
import auth from '../middleware/auth.js';
import multer from 'multer';
import path from 'path';
import fs from 'fs';

const Adminrouter = express.Router();


const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });


Adminrouter.get("/get-users", auth(["admin"]), async (req, res) => {
  try {
    const users = await User.find({ role: "admin" });
    res.json({ users });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching users", error: err });
  }
});


Adminrouter.post(
  "/create-router",
  auth(["admin"]),
  upload.single("profilePicture"),
  async (req, res) => {
    try {
      const { name, email, password, phone } = req.body;
      const profilePicture = req.file ? `/uploads/${req.file.filename}` : "";

      const existing = await User.findOne({ email });
      if (existing) return res.status(400).json({ message: "User Already Exists" });

      const hashPassword = await bcrypt.hash(password, 10);

      const newUser = await User.create({
        name,
        email,
        password: hashPassword,
        phone,
        role: "admin",
        profilePicture,
      });

      res.json({ message: "Admin account created successfully", user: newUser });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Error creating user", error });
    }
  }
);


Adminrouter.put(
  "/update-user/:id",
  auth(["admin"]),
  upload.single("profilePicture"),
  async (req, res) => {
    try {
      const { name, email, password, role, phone } = req.body;
      const user = await User.findById(req.params.id);
      if (!user) return res.status(404).json({ message: "User not found" });

      user.name = name || user.name;
      user.email = email || user.email;
      user.role = role || user.role;
      user.phone = phone || user.phone;

      if (password) user.password = await bcrypt.hash(password, 10);

      if (req.file) {
        if (user.profilePicture) {
          const oldFilePath = path.join("uploads", path.basename(user.profilePicture));
          fs.unlink(oldFilePath, (err) => { if (err) console.error(err); });
        }
        user.profilePicture = `/uploads/${req.file.filename}`;
      }

      await user.save();
      res.json({ message: "User updated successfully", user });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Server error", error });
    }
  }
);


Adminrouter.delete("/delete-user/:id", auth(["admin"]), async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    
    if (req.user.id === user._id.toString()) {
      return res.status(400).json({ message: "You cannot delete your own account" });
    }

    await User.findByIdAndDelete(req.params.id);
    res.json({ message: `Admin ${user.email} deleted successfully` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err });
  }
});


export default Adminrouter;
