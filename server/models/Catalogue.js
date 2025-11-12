import mongoose from "mongoose";

let Catalogue = new mongoose.Schema({
    channelId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Channel",
        required: true
    },
    SongName: {
        type: String,
        required: true
    },
    ThumbnailUrl: {
        type: String,
        required: true
    },
    Link: {
        type: String,
        required: true
    },
    date: { type: Date, default: Date.now }
},
{ timestamps: true }
);

export default mongoose.model("Catalogue", Catalogue);