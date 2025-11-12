import express from "express";
import ChannelStatic from "../models/ChannnelStatic.js";


const ChannelStaticRouter = express.Router();


ChannelStaticRouter.get("/", async (req, res) => {
  try {
    const statics = await ChannelStatic.find().populate("channelId");
    res.json(statics.filter(s => s.channelId !== null));

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


ChannelStaticRouter.post("/", async (req, res) => {
  try {
    const { channelId, totalVideos, totalSubscribers, totalViews } = req.body;

    const newStatic = new ChannelStatic({
      channelId,
      totalVideos,
      totalSubscribers,
      totalViews,
    });

    await newStatic.save();
    res.status(201).json(newStatic);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});



ChannelStaticRouter.put("/:id", async (req, res) => {
  try {
    const { totalVideos, totalSubscribers, totalViews } = req.body;

    const updated = await ChannelStatic.findByIdAndUpdate(
      req.params.id,
      { totalVideos, totalSubscribers, totalViews },
      { new: true }
    ).populate("channelId");
    if (!updated) return res.status(404).json({ message: "Channel static not found" });

    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});


ChannelStaticRouter.delete("/:id", async (req, res) => {
  try {
    const deleted = await ChannelStatic.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Not found" });

    res.json({ message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default ChannelStaticRouter;
