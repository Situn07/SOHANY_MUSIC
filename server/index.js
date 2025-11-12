import express from "express";
import connectDB from "./config/db.js";
import config from "./config/config.js";
import DefaulAdmin from "./services/defaultAdmin.js";
import Authrouter from "./routes/auth.js";
import Adminrouter from "./routes/admin.js";
import cors from 'cors';
import galleryRoutes from "./routes/gallery.js";
import Channelrouter from "./routes/Channel.js";
import ChannelStaticRouter from "./routes/ChannelStatic.js";
import LatestSongRouter from "./routes/LatestSongroute.js";
import LatestReleaseRouter from "./routes/LatestReleaseroute.js";
import CatalogueRouter from "./routes/Cataloguerouter.js";
import ContactUsRouter from "./routes/Contactusroute.js";


const app = express();
app.use(express.json());
app.use(cors({
  origin: "http://localhost:5173", 
  credentials: true
}));

app.get("/" , (req,res)=>{
    res.send("Home page")
})

app.use("/api/gallery", galleryRoutes);
app.use("/api/channels", Channelrouter);
app.use("/api/channel-statics", ChannelStaticRouter)
app.use("/api/latest-song" , LatestSongRouter)
app.use("/api/releases" , LatestReleaseRouter)
app.use("/api/catalogue" , CatalogueRouter)
app.use("/api/contactus" , ContactUsRouter )
app.use("/uploads", express.static("uploads"));
app.use("/auth" , Authrouter)
app.use("/admin" , Adminrouter)


connectDB().then(()=>{
    DefaulAdmin();
})

app.listen(config.port, () => {
  console.log(` Server running on port http://localhost:${config.port}`);
});


