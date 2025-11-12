import express from "express";

import ContactUs from "../models/Contactus.js";
import multer from "multer";


const ContactUsRouter = express.Router();


const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});

const upload = multer({ storage });

ContactUsRouter.post("/", upload.single("file"), async (req, res) => {
  const { name, email, phone, subject, message } = req.body;
  const filePath = req.file ? req.file.path : null;

  const newContact = new ContactUs({ name, email, phone, subject, message, file: filePath });
  await newContact.save();
  res.status(201).json({ message: "Message with file uploaded successfully!" });
});





ContactUsRouter.get("/", async (req, res) => {
    try {
        const contacts = await ContactUs.find().sort({ createdAt: -1 });
        res.status(200).json(contacts);
    } catch (error) {
        res.status(500).json({ message: "Error fetching messages", error: error.message });
    }
});


ContactUsRouter.get("/:id", async (req, res) => {
    try {
        const contact = await ContactUs.findById(req.params.id);
        if (!contact) return res.status(404).json({ message: "Message not found" });
        res.status(200).json(contact);
    } catch (error) {
        res.status(500).json({ message: "Error fetching message", error: error.message });
    }
});




export default ContactUsRouter;




