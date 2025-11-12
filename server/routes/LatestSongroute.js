import express from "express";
import LatestSong from "../models/LatestSong.js";


const LatestSongRouter = express.Router();


LatestSongRouter.post("/", async (req, res) => {
  try {
    const { channelId, SongName, Link } = req.body;

    if (!channelId || !SongName || !Link) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const newSong = new LatestSong({ channelId, SongName, Link });
    await newSong.save();

    res.status(201).json(newSong);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



LatestSongRouter.get("/", async (req, res) => {
  try {
    const songs = await LatestSong.find().populate("channelId");
    res.status(200).json(songs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



LatestSongRouter.get("/channel/:channelId", async (req, res) => {
  try {
    const { channelId } = req.params;
    const songs = await LatestSong.find({ channelId }).populate("channelId");

    if (!songs.length) {
      return res.status(404).json({ message: "No songs found for this channel" });
    }

    res.status(200).json(songs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



LatestSongRouter.put("/:id", async (req, res) => {
  try {
    const { id } = req.params; 
    const updatedSong = await LatestSong.findByIdAndUpdate(id, req.body, { new: true });

    if (!updatedSong) {
      return res.status(404).json({ message: "Song not found" });
    }

    res.status(200).json(updatedSong);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



LatestSongRouter.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const deletedSong = await LatestSong.findByIdAndDelete(id);

    if (!deletedSong) {
      return res.status(404).json({ message: "Song not found" });
    }

    res.status(200).json({ message: "Song deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


export default LatestSongRouter;
