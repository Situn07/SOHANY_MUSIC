import mongoose from "mongoose";

const ContactusSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
    },
    phone: {
        type: String,
        required: true,
        trim: true,
    },
    subject: {
        type: String,
        required: true,
    },
    message: {
        type: String,
        require : true
    },
  date: { type: Date, default: Date.now }

},
    { timestamps: true }
)


export default mongoose.model("ContactUs", ContactusSchema)