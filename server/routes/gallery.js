import express from "express";
import multer from "multer";
import path from "path";
import Gallery from "../models/Gallery.js";
import fs from "fs";

const galleryRoutes = express.Router();

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });


galleryRoutes.post("/add", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No image uploaded" });
    }

    const { title } = req.body;

    if (!title) {
      return res.status(400).json({ success: false, message: "Title is required" });
    }

    console.log("Request body:", req.body);
    console.log("Uploaded file:", req.file);

    const newGallery = new Gallery({
      title,
      imageUrl: `/uploads/${req.file.filename}`,
    });

    await newGallery.save();

    res.json({ success: true, data: newGallery });
  } catch (err) {
    console.error("Gallery add error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});


galleryRoutes.get("/", async (req, res) => {
  try {
    const gallery = await Gallery.find().sort({ createdAt: -1 });
    res.json({ success: true, data: gallery });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});


galleryRoutes.put("/update/:id", upload.single("image"), async (req, res) => {
  try {
    const { title } = req.body;
    const updateData = { title };


    if (req.file) {
      updateData.imageUrl = `/uploads/${req.file.filename}`;
    }

    const updatedGallery = await Gallery.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true } 
    );

    if (!updatedGallery) {
      return res.status(404).json({ success: false, message: "Gallery item not found" });
    }

    res.json({ success: true, data: updatedGallery });
  } catch (err) {
    console.error("Gallery update error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
});



galleryRoutes.delete("/:id", async (req, res) => {
  try {
    const galleryItem = await Gallery.findById(req.params.id);
    if (!galleryItem) return res.status(404).json({ success: false, message: "Not found" });

    // Delete the file (uploads/filename.jpg)
    fs.unlink(path.join("uploads", path.basename(galleryItem.imageUrl)), (err) => {
      if (err) console.error("File delete error:", err);
    });

    // Delete the database record
    await Gallery.findByIdAndDelete(req.params.id);

    res.json({ success: true, message: "Gallery item deleted" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});
export default galleryRoutes;
