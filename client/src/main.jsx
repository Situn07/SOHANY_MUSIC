import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import HeroSection from "./pages/HeroSection.jsx";
import Gallery from "./pages/Gallery.jsx";
import ContactUs from "./pages/ContactUs.jsx";
import Term_Condition from "./pages/Term_Condition.jsx";
import ChannelData from "./channel_data/ChannelData.jsx";
import Login from "./manage/Login.jsx";
import Dashboard from "./manage/Dashboard.jsx";
import CreateContact from "./manage/DashboardPages/CreateContact.jsx";
import AddGallery from "./manage/DashboardPages/AddGallery.jsx";
import ViewContact from "./manage/DashboardPages/ViewContact.jsx";
import MannageLatestSong from "./manage/DashboardPages/MannageLatestSong.jsx";
import MannageLatestRealease from "./manage/DashboardPages/MannageLatestRealease.jsx";
import AddChannelPage from "./manage/DashboardPages/AddChannelPage.jsx";
import ManageCatalogue from "./manage/DashboardPages/ManageCatalogue.jsx";
import ChannelStatics from "./manage/DashboardPages/ChannelStatics.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<HeroSection />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<ContactUs/>} />
          <Route path="/terms" element={<Term_Condition />} />
          <Route path="/channel/:channelId" element={<ChannelData />} />
        </Route>
        <Route path="/manage" element={<Login />} />
        <Route path="/manage/dashboard" element={<Dashboard />} />
        <Route path="/manage/createaccount" element={<Dashboard><CreateContact /></Dashboard>} />
        <Route path="/manage/addgallery" element={<Dashboard><AddGallery /></Dashboard>} />
        <Route path="manage/viewcontact" element={<Dashboard><ViewContact/></Dashboard>}/>
        <Route path="manage/latestsong" element={<Dashboard><MannageLatestSong/> </Dashboard>} />
        <Route path="manage/latestrelease" element={<Dashboard><MannageLatestRealease/></Dashboard>}/>
        <Route path="manage/addchannel" element={<Dashboard><AddChannelPage/></Dashboard>}/>
        <Route path="manage/catalogue" element={<Dashboard><ManageCatalogue/></Dashboard>}/>  
        <Route path="manage/channelstatics" element={<Dashboard><ChannelStatics/></Dashboard>}/>  
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
