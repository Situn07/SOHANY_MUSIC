
import mongoose from "mongoose";

const ChannelSchema = new mongoose.Schema({
  Channelname: { type: String, required: true },
  thumbnailUrl: { type: String, default: null },
  date: { type: Date, default: Date.now }
});

export default mongoose.model("Channel", ChannelSchema);

