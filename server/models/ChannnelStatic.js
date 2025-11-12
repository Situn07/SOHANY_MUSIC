import mongoose from "mongoose";


const ChannelStaticSchema = new mongoose.Schema(
  {
    channelId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Channel", 
      required: true,
    },
    totalVideos: {
      type: Number,
      default: 0,
    },
    totalSubscribers: {
      type: Number,
      default: 0,
    },
    totalViews: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);


const ChannelStatic = mongoose.model("ChannelStatic", ChannelStaticSchema);

export default ChannelStatic;
