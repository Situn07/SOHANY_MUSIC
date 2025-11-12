import express from 'express';
import User from '../models/User.js';
import jwt from 'jsonwebtoken';
import config from '../config/config.js';
import bcrypt from 'bcrypt'

const Authrouter = express.Router();

Authrouter.post("/login", async (req, res) => {
    try {
        const { email, password  } = req.body;
        const adminuser = await User.findOne({ email })

        if (!adminuser) {
            return res.status(404).json({ message: "User not found" });
        }

        const validPass = await bcrypt.compare(password, adminuser.password);
        if (!validPass) {
            return res.status(400).json({ message: "Invalid password" });
        }

        const token = jwt.sign(
            { id: adminuser._id, isDefault: adminuser.isDefault },
            config.secretkey,
            { expiresIn: "1h" }
        );

        //  profile picture URL
        let profilePictureUrl = "";
        if (adminuser.profilePicture) {
            // Check if it's already a full URL or just a path
            if (adminuser.profilePicture.startsWith('http')) {
                profilePictureUrl = adminuser.profilePicture;
            } else {
                // Remove leading slash if present to avoid double slash
                const cleanPath = adminuser.profilePicture.startsWith('/') 
                    ? adminuser.profilePicture.substring(1) 
                    : adminuser.profilePicture;
                profilePictureUrl = `http://localhost:5000/${cleanPath}`;
            }
        }

        res.json({
            message: "Login successful",
            token,
            user: {
                id: adminuser._id,
                name: adminuser.name,
                email: adminuser.email,
                role: adminuser.role,
                isDefault: adminuser.isDefault,
                phone: adminuser.phone || "",
                profilePicture: profilePictureUrl,
                // Add all possible image fields for frontend
                image: profilePictureUrl,
                avatar: profilePictureUrl,
                profile: profilePictureUrl
            }
        });

    } catch (error) {
        res.status(400).json({ message: error })
    }
})

export default Authrouter;