import React, { useState, useEffect } from "react";
import axios from "axios";

const ChannelStatics = () => {
  const [channels, setChannels] = useState([]);
  const [filteredChannels, setFilteredChannels] = useState([]); 
  const [selectedChannel, setSelectedChannel] = useState("");
  const [formData, setFormData] = useState({
    videos: "",
    subscribers: "",
    views: "",
  });

  const fetchChannels = () => {
    axios
      .get("http://localhost:5000/api/channel-statics")
      .then((res) => {
        const filtered = res.data
          .filter((ch) =>
            ch.channelId?.category
              ? ch.channelId.category.toLowerCase() === "music"
              : true
          )
          
          .sort((a, b) => {
            const dateA = new Date(a.channelId?.date || a.channelId?.createdAt || a.date || a.createdAt);
            const dateB = new Date(b.channelId?.date || b.channelId?.createdAt || b.date || b.createdAt);
            return dateB - dateA; 
          });
        
        setChannels(filtered);
        setFilteredChannels(filtered); 
      })
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchChannels();
  }, []);

  useEffect(() => {
    
    if (selectedChannel) {
      const filtered = channels.filter(ch => ch.channelId?._id === selectedChannel);
      setFilteredChannels(filtered);
    } else {
      
      setFilteredChannels(channels);
    }
  }, [selectedChannel, channels]);

  const handleChannelChange = (e) => {
    const id = e.target.value;
    setSelectedChannel(id);
    const ch = channels.find((c) => c.channelId?._id === id);
    if (ch) {
      setFormData({
        videos: ch.totalVideos || "",
        subscribers: ch.totalSubscribers || "",
        views: ch.totalViews || "",
      });
    } else {
      setFormData({ videos: "", subscribers: "", views: "" });
    }
  };

  const handleInputChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!selectedChannel) return alert("Please select a channel!");
    const channelToUpdate = channels.find(
      (ch) => ch.channelId._id === selectedChannel
    );

    if (!channelToUpdate) return;

    try {
      const updated = {
        totalVideos: Number(formData.videos) || channelToUpdate.totalVideos,
        totalSubscribers: Number(formData.subscribers) || channelToUpdate.totalSubscribers,
        totalViews: Number(formData.views) || channelToUpdate.totalViews,
      };

      await axios.put(
        `http://localhost:5000/api/channel-statics/${channelToUpdate._id}`,
        updated
      );

      fetchChannels();
      setSelectedChannel("");
      setFormData({ videos: "", subscribers: "", views: "" });
    } catch (err) {
      console.error(err);
    }
  };

  // Function to clear filter and show all channels
  const clearFilter = () => {
    setSelectedChannel("");
    setFormData({ videos: "", subscribers: "", views: "" });
  };

  return (
    <div className="space-y-10">
      {/* Form Section */}
      <div className="max-w-10xl mx-auto bg-[#F5F5F5] rounded-2xl shadow-lg p-8 border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Update Channel Statistics
        </h2>

        <form
          onSubmit={handleUpdate}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {/* Channel Dropdown */}
          <div>
            <label className="block text-sm font-medium text-gray-600">
              Music Channel
            </label>
            <select
              value={selectedChannel}
              onChange={handleChannelChange}
              className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select Music Channel</option>
              {channels.map((ch) => (
                <option key={ch._id} value={ch.channelId?._id}>
                  {ch.channelId?.Channelname || "Deleted Channel"}
                </option>
              ))}
            </select>
          </div>

          {/* Total Videos */}
          <div>
            <label className="block text-sm font-medium text-gray-600">
              Total Videos
            </label>
            <input
              type="number"
              name="videos"
              value={formData.videos}
              onChange={handleInputChange}
              placeholder="Enter total videos"
              className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Subscribers */}
          <div>
            <label className="block text-sm font-medium text-gray-600">
              Subscribers
            </label>
            <input
              type="number"
              name="subscribers"
              value={formData.subscribers}
              onChange={handleInputChange}
              placeholder="Enter subscribers"
              className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Total Views */}
          <div>
            <label className="block text-sm font-medium text-gray-600">
              Total Views
            </label>
            <input
              type="number"
              name="views"
              value={formData.views}
              onChange={handleInputChange}
              placeholder="Enter total views"
              className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Submit Button */}
          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-all duration-300 shadow-md"
            >
              Update Channel
            </button>
          </div>
        </form>
      </div>

      {/* Table Section */}
      <div className="bg-[#F5F5F5] rounded-2xl shadow-lg p-6 border border-gray-100">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-gray-800">
            Music Channel List
          </h3>
          {selectedChannel && (
            <button
              onClick={clearFilter}
              className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition"
            >
              Show All Channels
            </button>
          )}
        </div>

        {filteredChannels.length === 0 ? (
          <p className="text-gray-500 text-center py-6">
            {selectedChannel ? "No data found for this channel." : "No music channels available."}
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
              <thead className="bg-blue-50 text-gray-700 text-left">
                <tr>
                  <th className="px-4 py-3 border">S.No</th>
                  <th className="px-4 py-3 border">Channel</th>
                  <th className="px-4 py-3 border">Total Videos</th>
                  <th className="px-4 py-3 border">Subscribers</th>
                  <th className="px-4 py-3 border">Total Views</th>
                  <th className="px-4 py-3 border text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredChannels.map((ch, index) => (
                  <tr
                    key={ch._id}
                    className="hover:bg-gray-50 transition duration-200"
                  >
                    <td className="px-4 py-3 border">{index + 1}</td>
                    <td className="px-4 py-3 border">
                      {ch.channelId?.Channelname || "Deleted Channel"}
                    </td>
                    <td className="px-4 py-3 border">{ch.totalVideos}</td>
                    <td className="px-4 py-3 border">{ch.totalSubscribers}</td>
                    <td className="px-4 py-3 border">{ch.totalViews}</td>
                    <td className="px-4 py-3 border text-center space-x-2">
                      <button
                        onClick={() => handleChannelChange({ target: { value: ch.channelId?._id } })}
                        className="px-3 py-1 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 transition"
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChannelStatics;