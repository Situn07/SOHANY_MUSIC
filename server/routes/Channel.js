import express from "express";
import multer from "multer";
import path from "path";
import Channel from "../models/Channel.js";
import ChannelStatic from "../models/ChannnelStatic.js";

const Channelrouter = express.Router();

// Multer storage
const Storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname)),
});

const upload = multer({ storage: Storage });

// Add Channel
Channelrouter.post("/", upload.single("thumbnail"), async (req, res) => {
  try {
    const { Channelname } = req.body;
    const thumbnailUrl = req.file ? `/uploads/${req.file.filename}` : null;

    // Create the channel
    const channel = await Channel.create({ Channelname, thumbnailUrl });

    // Create default stats for this new channel
    await ChannelStatic.create({
      channelId: channel._id,
      totalVideos: 0,
      totalSubscribers: 0,
      totalViews: 0,
    });

    res.status(201).json(channel);
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Get Channels
Channelrouter.get("/", async (req, res) => {
  try {
    const channels = await Channel.find().sort({ date: -1 });
    res.status(200).json(channels);
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

Channelrouter.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const channel = await Channel.findById(id);
    if (!channel) return res.status(404).json({ message: "Channel not found" });

    const stats = await ChannelStatic.findOne({ channelId: id });
    res.json({ ...channel.toObject(), stats });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update Channel
Channelrouter.put("/:id", upload.single("thumbnail"), async (req, res) => {
  try {
    const { id } = req.params;
    const { Channelname } = req.body;

    const updateData = { Channelname };
    if (req.file) updateData.thumbnailUrl = `/uploads/${req.file.filename}`;

    const channel = await Channel.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    res.json(channel);
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});


// Delete Channel
Channelrouter.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;


    await Channel.findByIdAndDelete(id);

 
    await ChannelStatic.deleteOne({ channelId: id });

    res.json({ message: "Channel and related stats deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


export default Channelrouter;
