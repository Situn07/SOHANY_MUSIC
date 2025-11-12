import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import axios from 'axios';

const Navbar = ({ title }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [channelName, setChannelName] = useState('');

  
  useEffect(() => {
    const fetchChannelName = async () => {
      
      if (location.pathname.includes('/channel/')) {
        try {
          const channelId = location.pathname.split('/channel/')[1];
          const response = await axios.get(`http://localhost:5000/api/channels/${channelId}`);
          if (response.data && response.data.Channelname) {
            setChannelName(response.data.Channelname);
          } else {
            setChannelName(title);
          }
        } catch (error) {
          console.error('Error fetching channel name:', error);
          setChannelName(title);
        }
      } else {
        // Agar channel page par nahi hain to normal title show karein
        setChannelName(title);
      }
    };

    fetchChannelName();
  }, [location.pathname, title]);

  return (
    <nav className="w-full h-[90px] flex items-center justify-between bg-gradient-to-r from-[#F5D2D2] via-cyan-700 to-[#F5D2D2] shadow-xl sticky top-0 z-50 px-4 sm:px-6 md:px-10 py-4">
      
      <div className="cursor-pointer flex-shrink-0">
        <img
          src={"/src/images/sohany_official.png"}
          alt="sohany_official"
          className="h-12 sm:h-14 md:h-16 lg:h-22 w-auto"
          onClick={() => navigate('/')}
        />
      </div>

      {/* Dynamic Title - Channel page par channel name show karega */}
      <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold 
             text-center flex-grow 
             text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.4)] 
             tracking-wide">
        {channelName}
      </h1>

      <ul className="hidden md:flex items-center space-x-6 text-sm sm:text-base md:text-lg lg:text-xl font-medium">
        <li>
          <Link to="/" className="hover:text-blue-500 transition">Home</Link>
        </li>
        <li>
          <Link to="/gallery" className="hover:text-blue-500 transition">Gallery</Link>
        </li>
        <li>
          <Link to="/contact" className="hover:text-blue-500 transition">Contact Us</Link>
        </li>
      </ul>

      <button
        className="md:hidden text-2xl ml-4"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </button>

      {menuOpen && (
        <ul className="absolute top-[90px] left-0 w-full 
               bg-gradient-to-r from-[#F5D2D2] via-cyan-700 to-[#F5D2D2] 
               py-6 space-y-4 text-lg font-medium flex flex-col items-center 
               md:hidden shadow-lg transition-all duration-300 ease-in-out">
          <li>
            <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          </li>
          <li>
            <Link to="/gallery" onClick={() => setMenuOpen(false)}>Gallery</Link>
          </li>
          <li>
            <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact Us</Link>
          </li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;