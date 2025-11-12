import express from "express";
import Catalogue from "../models/Catalogue.js";

const CatalogueRouter = express.Router();


CatalogueRouter.post("/", async (req, res) => {
    try {
        const { channelId, SongName, ThumbnailUrl, Link } = req.body;
        if (!channelId || !SongName || !ThumbnailUrl || !Link) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const release = new Catalogue({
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


CatalogueRouter.get("/", async (req, res) => {
    try {
        const releases = await Catalogue.find()
            .populate("channelId", "Channelname")
            .sort({ createdAt: -1 });
        res.json(releases);
    } catch (error) {
        console.error("Error fetching releases:", error);
        res.status(500).json({ message: "Server error" });
    }
});



CatalogueRouter.get("/channel/:channelId", async (req, res) => {
  try {
    const releases = await Catalogue.find({ channelId: req.params.channelId })
      .populate("channelId", "Channelname")
      .sort({ createdAt: -1 });

    if (!releases || releases.length === 0) {
      return res.status(404).json({ message: "No releases found for this channel" });
    }

    res.json(releases);
  } catch (error) {
    console.error("Error fetching channel releases:", error);
    res.status(500).json({ message: "Server error" });
  }
});



CatalogueRouter.put("/:id", async (req, res) => {
    try {
        const { SongName, ThumbnailUrl, Link, channelId } = req.body;

        const updated = await Catalogue.findByIdAndUpdate(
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



CatalogueRouter.delete("/:id", async (req, res) => {
    try {
        const deleted = await Catalogue.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ message: "Release not found" });

        res.json({ message: "Release deleted successfully" });
    } catch (error) {
        console.error("Error deleting release:", error);
        res.status(500).json({ message: "Server error" });
    }
});

export default CatalogueRouter;
