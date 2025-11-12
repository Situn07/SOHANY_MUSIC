import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const HeroSection = () => {
  const [channels, setChannels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchChannels = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/channels");
        setChannels(res.data);
      } catch (err) {
        console.error("Error fetching channels:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchChannels();
  }, []);

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center"> 
        <p className="text-xl text-gray-600">Loading channels...</p>
      </div>
    );
  }

  if (channels.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center"> 
        <h2 className="text-3xl font-extrabold text-center mt-8 
               text-gray-900 relative 
               drop-shadow-[2px_2px_6px_rgba(0,0,0,0.25)] 
               hover:drop-shadow-[4px_4px_10px_rgba(0,0,0,0.35)] 
               transition-all duration-300 mb-8">
          OUR CHANNELS
        </h2>
        <p className="text-xl text-gray-600 text-center">
          No channels available at the moment
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-[70vh] flex flex-col justify-center mb-16"> 
      <h2 className="text-3xl font-extrabold text-center mt-8 
               text-gray-900 relative 
               drop-shadow-[2px_2px_6px_rgba(0,0,0,0.25)] 
               hover:drop-shadow-[4px_4px_10px_rgba(0,0,0,0.35)] 
               transition-all duration-300 mb-12">
        OUR CHANNELS
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5 p-4 mx-auto w-full max-w-7xl flex-1">
        {channels.map((channel, index) => (
          <div
            key={index}
            className="transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-105 custom-hover-shadow rounded-lg"
          >
            <Link to={`/channel/${channel._id}`} className="block h-full">
              <div className="flex flex-col h-full p-2">
                <div className="flex-1 flex items-center justify-center">
                  <img 
                    src={`http://localhost:5000${channel.thumbnailUrl}`} 
                    alt={channel.Channelname}
                    className="w-full h-48 object-contain"
                  />
                </div>
                <div className="pt-0">
                  <h1 className="text-center text-xl font-bold text-gray-800 tracking-tight">
                    {channel.Channelname}
                  </h1>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeroSection;