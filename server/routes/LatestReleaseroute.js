import express from "express";
import LatestRelease from "../models/LatestRelease.js";

const LatestReleaseRouter = express.Router();


LatestReleaseRouter.post("/", async (req, res) => {
    try {
        const { channelId, SongName, ThumbnailUrl, Link } = req.body;
        if (!channelId || !SongName || !ThumbnailUrl || !Link) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const release = new LatestRelease({
            channelId,
            SongName,
            ThumbnailUrl,
            Link,
        });

        const saved = await release.save();

        await saved.populate("channelId", "Channelname");

        res.status(201).json(saved);
    } catch (error) {
        console.error("Error creating release:", error);
        res.status(500).json({ message: "Server error" });
    }
});


LatestReleaseRouter.get("/", async (req, res) => {
    try {
        const releases = await LatestRelease.find()
            .populate("channelId", "Channelname")
            .sort({ createdAt: -1 });
        res.json(releases);
    } catch (error) {
        console.error("Error fetching releases:", error);
        res.status(500).json({ message: "Server error" });
    }
});


LatestReleaseRouter.get("/channel/:channelId", async (req, res) => {
  try {
    const { channelId } = req.params;
    const releases = await LatestRelease.find({ channelId }).populate("channelId", "Channelname");
    if (!releases.length) return res.status(404).json({ message: "No releases found for this channel" });
    res.status(200).json(releases);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


LatestReleaseRouter.put("/:id", async (req, res) => {
    try {
        const { SongName, ThumbnailUrl, Link, channelId } = req.body;

        const updated = await LatestRelease.findByIdAndUpdate(
            req.params.id,
            { SongName, ThumbnailUrl, Link, channelId },
            { new: true }
        ).populate("channelId", "Channelname");

        if (!updated) return res.status(404).json({ message: "Release not found" });

        res.json(updated);
    } catch (error) {
        console.error("Error updating release:", error);
        res.status(500).json({ message: "Server error" });
    }
});



LatestReleaseRouter.delete("/:id", async (req, res) => {
    try {
        const deleted = await LatestRelease.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ message: "Release not found" });

        res.json({ message: "Release deleted successfully" });
    } catch (error) {
        console.error("Error deleting release:", error);
        res.status(500).json({ message: "Server error" });
    }
});

export default LatestReleaseRouter;
