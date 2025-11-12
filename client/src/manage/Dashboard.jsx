import React, { useState, useEffect } from "react";
import {
  FaAngleDoubleLeft,
  FaAngleDoubleRight,
  FaBars,
  FaHome,
  FaUser,
  FaUserPlus,
  FaImages,
  FaImage,
  FaPhone,
  FaEye,
  FaTv,
  FaChartBar,
  FaMusic,
  FaRocket,
  FaBook,
  FaSignOutAlt,
  FaUsers,
  FaYoutube,
  FaSync,
} from "react-icons/fa";
import axios from "axios";

import CreateContact from "./DashboardPages/CreateContact";
import AddGallery from "./DashboardPages/AddGallery";
import ViewContact from "./DashboardPages/ViewContact";
import AddChannelPage from "./DashboardPages/AddChannelPage";
import ChannelStatics from "./DashboardPages/ChannelStatics";
import MannageLatestSong from "./DashboardPages/MannageLatestSong";
import MannageLatestRealease from "./DashboardPages/MannageLatestRealease";
import ManageCatalogue from "./DashboardPages/ManageCatalogue";
import { useLocation, useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [profileOpen, setProfileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [openSlider, setOpenSlider] = useState(true);
  const [user, setUser] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [stats, setStats] = useState({
    totalAdmins: 0,
    totalGalleryImages: 0,
    totalChannels: 0,
    loading: true,
  });

  const navigate = useNavigate();
  const location = useLocation();

  const getActivePage = () => {
    const path = location.pathname;
    if (path === "/manage/dashboard") return "home";
    if (path.includes("createaccount")) return "createAccount";
    if (path.includes("addgallery")) return "addGallery";
    if (path.includes("viewcontact")) return "showContact";
    if (path.includes("addchannel")) return "addChannel";
    if (path.includes("channelstatics")) return "ChanneStatics";
    if (path.includes("latestsong")) return "latestSong";
    if (path.includes("latestrelease")) return "latestRelease";
    if (path.includes("catalogue")) return "catalogue";
    return "home";
  };

  const activePage = getActivePage();

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("user"));
    if (!loggedUser) {
      window.location.href = "/manage";
    } else {
      setUser(loggedUser);
      if (location.pathname === "/manage/dashboard") {
        fetchStats();
      }
    }
  }, [location.pathname]);

  useEffect(() => {
    if (activePage === "home") {
      fetchStats();
    }
  }, [activePage]);

  const fetchStats = async () => {
    try {
      setStats((prev) => ({ ...prev, loading: true }));
      const token = localStorage.getItem("token");

      const adminRes = await axios.get(
        "http://localhost:5000/admin/get-users",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const channelRes = await axios.get("http://localhost:5000/api/channels");

      let galleryCount = 0;
      try {
        const galleryRes = await axios.get("http://localhost:5000/api/gallery");

        if (
          galleryRes.data &&
          galleryRes.data.success &&
          Array.isArray(galleryRes.data.data)
        ) {
          galleryCount = galleryRes.data.data.length;
        } else if (Array.isArray(galleryRes.data)) {
          galleryCount = galleryRes.data.length;
        } else if (galleryRes.data && Array.isArray(galleryRes.data.images)) {
          galleryCount = galleryRes.data.images.length;
        } else if (galleryRes.data && galleryRes.data.gallery) {
          galleryCount = galleryRes.data.gallery.length;
        } else {
          galleryCount = 0;
        }
      } catch (galleryError) {
        console.log("Gallery API not available" + galleryError);
        galleryCount = 0;
      }

      setStats({
        totalAdmins: adminRes.data.users?.length || 0,
        totalChannels: channelRes.data?.length || 0,
        totalGalleryImages: galleryCount,
        loading: false,
      });
    } catch (error) {
      console.error("Error fetching stats:", error);
      setStats((prev) => ({ ...prev, loading: false }));
    }
  };

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/manage";
  };

  const handleLogoClick = () => {
    navigate("/manage/dashboard");
    if (mobileMenuOpen) {
      setMobileMenuOpen(false);
    }
  };

  const handleNavigation = (page) => {
    const routes = {
      home: "/manage/dashboard",
      createAccount: "/manage/createaccount",
      addGallery: "/manage/addgallery",
      showContact: "/manage/viewcontact",
      addChannel: "/manage/addchannel",
      ChanneStatics: "/manage/channelstatics",
      latestSong: "/manage/latestsong",
      latestRelease: "/manage/latestrelease",
      catalogue: "/manage/catalogue"
    };

    if (routes[page]) {
      navigate(routes[page]);
    }

    if (mobileMenuOpen) {
      setMobileMenuOpen(false);
    }
  };

  const handleProfileClick = () => {
    setProfileOpen(true);
  };

  const renderContent = () => {
    switch (activePage) {
      case "createAccount":
        return <CreateContact onDataUpdate={fetchStats} />;
      case "addGallery":
        return <AddGallery onDataUpdate={fetchStats} />;
      case "showContact":
        return <ViewContact />;
      case "addChannel":
        return <AddChannelPage onDataUpdate={fetchStats} />;
      case "ChanneStatics":
        return <ChannelStatics />;
      case "latestSong":
        return <MannageLatestSong />;
      case "latestRelease":
        return <MannageLatestRealease />;
      case "catalogue":
        return <ManageCatalogue />;
      default:
        return (
          <DashboardHome
            stats={stats}
            onRefresh={fetchStats}
            user={user}
            onProfileClick={handleProfileClick}
          />
        );
    }
  };

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [activePage]);

  return (
    <div className="flex min-h-screen font-sans text-gray-800 bg-gradient-to-br from-[#E0F7FA] to-[#CDE8E5]">
      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        ></div>
      )}

      {/* Sidebar - Fixed Position */}
      <aside
        className={`fixed md:sticky top-0 h-screen z-50 ${openSlider ? "w-72" : "w-20"
          } bg-white shadow-lg flex flex-col border-r border-gray-200 transition-all duration-300
        ${mobileMenuOpen
            ? "translate-x-0"
            : "-translate-x-full md:translate-x-0"
          }`}
      >
        {/* Logo Section */}
        <div className="p-4 flex justify-between items-center border-b border-gray-200">
          <div
            onClick={handleLogoClick}
            className="flex items-center space-x-3 cursor-pointer transition-transform hover:scale-105"
          >
            {openSlider && (
              <img
                src={"/src/images/sohany_official.png"}
                alt="official logo"
                className="h-25 w-25 object-contain"
              />
            )}
            {!openSlider && (
              <img
                src={"/src/images/sohany_official.png"}
                alt="official logo"
                className="h-10 w-10 object-contain"
              />
            )}
          </div>
          <button
            onClick={() => setOpenSlider(!openSlider)}
            className="text-blue-700 text-lg hover:text-blue-900 transition"
          >
            {openSlider ? <FaAngleDoubleLeft /> : <FaAngleDoubleRight />}
          </button>
        </div>

        {/* Navigation - Scrollable if needed */}
        <nav className="p-4 space-y-4 text-gray-700 font-medium flex-1 overflow-y-auto">
          {/* Dashboard Home */}
          <div>
            <button
              onClick={() => handleNavigation("home")}
              className={`w-full text-left hover:text-blue-600 flex items-center transition py-2 ${activePage === "home" ? "text-blue-600 font-semibold" : ""
                }`}
            >
              <FaHome className="mr-3" />
              {openSlider && "Dashboard Home"}
            </button>
          </div>

          {/* Profile Section */}
          <div>
            <button
              onClick={() => toggleMenu("profile")}
              className="w-full text-left hover:text-blue-600 flex items-center justify-between transition py-2"
            >
              <div className="flex items-center">
                <FaUser className="mr-3" />
                {openSlider && "Profile Section"}
              </div>
              {openSlider && (
                <span className="text-sm">
                  {openMenu === "profile" ? "−" : "+"}
                </span>
              )}
            </button>
            <div
              className={`ml-3 mt-2 space-y-2 text-sm text-gray-600 overflow-hidden transition-all duration-300 ${openMenu === "profile" ? "max-h-40" : "max-h-0"
                }`}
            >
              <div
                className={`hover:text-blue-500 cursor-pointer py-1 flex items-center ${activePage === "createAccount" ? "text-blue-600 font-semibold" : ""
                  }`}
                onClick={() => handleNavigation("createAccount")}
              >
                <FaUserPlus className="mr-3" />
                {openSlider && "Create Account"}
              </div>
            </div>
          </div>

          {/* Gallery Management */}
          <div>
            <button
              onClick={() => toggleMenu("gallery")}
              className="w-full text-left hover:text-blue-600 flex items-center justify-between transition py-2"
            >
              <div className="flex items-center">
                <FaImages className="mr-3" />
                {openSlider && "Gallery Management"}
              </div>
              {openSlider && (
                <span className="text-sm">
                  {openMenu === "gallery" ? "−" : "+"}
                </span>
              )}
            </button>
            <div
              className={`ml-3 mt-2 space-y-2 text-sm text-gray-600 overflow-hidden transition-all duration-300 ${openMenu === "gallery" ? "max-h-40" : "max-h-0"
                }`}
            >
              <div
                className={`hover:text-blue-500 cursor-pointer py-1 flex items-center ${activePage === "addGallery" ? "text-blue-600 font-semibold" : ""
                  }`}
                onClick={() => handleNavigation("addGallery")}
              >
                <FaImage className="mr-3" />
                {openSlider && "Add Gallery Section"}
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <button
              onClick={() => toggleMenu("contact")}
              className="w-full text-left hover:text-blue-600 flex items-center justify-between transition py-2"
            >
              <div className="flex items-center">
                <FaPhone className="mr-3" />
                {openSlider && "View Contact"}
              </div>
              {openSlider && (
                <span className="text-sm">
                  {openMenu === "contact" ? "−" : "+"}
                </span>
              )}
            </button>
            <div
              className={`ml-3 mt-2 space-y-2 text-sm text-gray-600 overflow-hidden transition-all duration-300 ${openMenu === "contact" ? "max-h-40" : "max-h-0"
                }`}
            >
              <div
                className={`hover:text-blue-500 cursor-pointer py-1 flex items-center ${activePage === "showContact" ? "text-blue-600 font-semibold" : ""
                  }`}
                onClick={() => handleNavigation("showContact")}
              >
                <FaEye className="mr-3" />
                {openSlider && "Show Contact Section"}
              </div>
            </div>
          </div>

          {/* Manage Channel */}
          <div>
            <button
              onClick={() => toggleMenu("channel")}
              className="w-full text-left hover:text-blue-600 flex items-center justify-between transition py-2"
            >
              <div className="flex items-center">
                <FaTv className="mr-3" />
                {openSlider && "Manage Channel"}
              </div>
              {openSlider && (
                <span className="text-sm">
                  {openMenu === "channel" ? "−" : "+"}
                </span>
              )}
            </button>
            <div
              className={`ml-3 mt-2 space-y-2 text-sm text-gray-600 overflow-hidden transition-all duration-300 ${openMenu === "channel" ? "max-h-96" : "max-h-0"
                }`}
            >
              <div
                className={`hover:text-blue-500 cursor-pointer py-1 flex items-center ${activePage === "addChannel" ? "text-blue-600 font-semibold" : ""
                  }`}
                onClick={() => handleNavigation("addChannel")}
              >
                <FaTv className="mr-3" />
                {openSlider && "Add Channel Page"}
              </div>
              <div
                className={`hover:text-blue-500 cursor-pointer py-1 flex items-center ${activePage === "ChanneStatics" ? "text-blue-600 font-semibold" : ""
                  }`}
                onClick={() => handleNavigation("ChanneStatics")}
              >
                <FaChartBar className="mr-3" />
                {openSlider && "Channel Statistics"}
              </div>
              <div
                className={`hover:text-blue-500 cursor-pointer py-1 flex items-center ${activePage === "latestSong" ? "text-blue-600 font-semibold" : ""
                  }`}
                onClick={() => handleNavigation("latestSong")}
              >
                <FaMusic className="mr-3" />
                {openSlider && "Latest Song"}
              </div>
              <div
                className={`hover:text-blue-500 cursor-pointer py-1 flex items-center ${activePage === "latestRelease" ? "text-blue-600 font-semibold" : ""
                  }`}
                onClick={() => handleNavigation("latestRelease")}
              >
                <FaRocket className="mr-3" />
                {openSlider && "Latest Release"}
              </div>
              <div
                className={`hover:text-blue-500 cursor-pointer py-1 flex items-center ${activePage === "catalogue" ? "text-blue-600 font-semibold" : ""
                  }`}
                onClick={() => handleNavigation("catalogue")}
              >
                <FaBook className="mr-3" />
                {openSlider && "Catalogue"}
              </div>
            </div>
          </div>
        </nav>
      </aside>

      {/* Right Side Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header - Fixed Position */}
        <div className="sticky top-0 z-30 p-5 ph-[70px] flex items-center justify-between px-4 md:px-6 bg-gradient-to-r from-[#7AB2B2] to-[#4A9EA9] border-b border-gray-300 shadow-md">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden text-white text-xl p-2"
          >
            <FaBars />
          </button>

          <h1 className="text-xl font-bold text-white tracking-wide flex-1 text-center md:text-left">
            Dashboard Panel
          </h1>

          {/* Profile Section */}
          <div className="relative">
            <img
              src={
                user?.profilePicture ||
                user?.image ||
                user?.avatar ||
                user?.profile ||
                "https://via.placeholder.com/150/000000/FFFFFF?text=No+Image"
              }
              alt="Profile"
              className="w-13 h-13 rounded-full cursor-pointer border-2 border-white shadow hover:ring-2 hover:ring-blue-300 transition object-cover"
              onClick={() => setProfileOpen(!profileOpen)}
            />
            {profileOpen && user && (
              <div className="absolute right-0 mt-3 w-44 bg-white shadow-lg rounded-lg border border-gray-200 z-50">
                <div className="px-4 py-2 border-b border-gray-200 font-semibold text-gray-700">
                  {user.name}
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 hover:bg-blue-50 hover:text-blue-700 transition-colors duration-200 rounded-b-lg flex items-center"
                >
                  <FaSignOutAlt className="mr-2" />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Main Content - Scrollable Area */}
        <div className="flex-1 overflow-auto bg-[#697565]">
          <div className="p-4 md:p-6">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

const DashboardHome = ({ stats, onRefresh, user, onProfileClick }) => {
  return (
    <div className="space-y-8">
      {/* Welcome Section with User Profile and Refresh Button */}
      <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* User Welcome Section */}
          <div className="flex items-center space-x-4 flex-1">
            <img
              src={
                user?.profilePicture ||
                user?.image ||
                user?.avatar ||
                user?.profile ||
                "https://via.placeholder.com/150/000000/FFFFFF?text=No+Image"
              }
              alt="Profile"
              className="w-20 h-20 rounded-full cursor-pointer border-4 border-blue-100 shadow-lg hover:border-blue-300 transition-all duration-300 object-cover"
              onClick={onProfileClick}
            />
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                Welcome back, {user?.name || "Admin"}! 👋
              </h1>
              <p className="text-gray-600">
                Manage your content and track your statistics efficiently
              </p>
            </div>
          </div>

          {/* Refresh Button */}
          <button
            onClick={onRefresh}
            disabled={stats.loading}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-xl transition-all duration-300 disabled:opacity-50 flex items-center shadow-lg hover:shadow-xl transform hover:-translate-y-1"
          >
            <FaSync className={`mr-2 ${stats.loading ? "animate-spin" : ""}`} />
            {stats.loading ? "Refreshing..." : "Refresh Data"}
          </button>
        </div>
      </div>

      {/* Three Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Total Admins Card */}
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg p-6 text-white transform hover:scale-105 transition-transform duration-300">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold mb-2">Total Admins</h3>
              <p className="text-4xl font-bold">
                {stats.loading ? (
                  <span className="text-2xl animate-pulse">⟳</span>
                ) : (
                  stats.totalAdmins
                )}
              </p>
              <p className="text-blue-100 text-sm mt-2">
                Profile Section Accounts
              </p>
            </div>
            <div className="bg-black bg-opacity-20 p-4 rounded-full">
              <FaUsers className="text-2xl" />
            </div>
          </div>
        </div>

        {/* Total Gallery Images Card */}
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl shadow-lg p-6 text-white transform hover:scale-105 transition-transform duration-300">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold mb-2">Gallery Images</h3>
              <p className="text-4xl font-bold">
                {stats.loading ? (
                  <span className="text-2xl animate-pulse">⟳</span>
                ) : (
                  stats.totalGalleryImages
                )}
              </p>
              <p className="text-green-100 text-sm mt-2">
                Gallery Management Images
              </p>
            </div>
            <div className="bg-black bg-opacity-20 p-4 rounded-full">
              <FaImages className="text-2xl" />
            </div>
          </div>
        </div>

        {/* Total Channels Card */}
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl shadow-lg p-6 text-white transform hover:scale-105 transition-transform duration-300">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold mb-2">YouTube Channels</h3>
              <p className="text-4xl font-bold">
                {stats.loading ? (
                  <span className="text-2xl animate-pulse">⟳</span>
                ) : (
                  stats.totalChannels
                )}
              </p>
              <p className="text-purple-100 text-sm mt-2">
                Manage Channel Section
              </p>
            </div>
            <div className="bg-black bg-opacity-20 p-4 rounded-full">
              <FaYoutube className="text-2xl" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;