import React, { useState, useEffect } from "react";
import axios from "axios";

const MannageLatestSong = () => {
  const [songs, setSongs] = useState([]);
  const [channels, setChannels] = useState([]);
  const [selectedChannel, setSelectedChannel] = useState("");
  const [formData, setFormData] = useState({ SongName: "", Link: "" });
  const [editingId, setEditingId] = useState(null);
  const [filteredSongs, setFilteredSongs] = useState([]); // New state for filtered songs

  useEffect(() => {
    fetchSongs();
    fetchChannels();
  }, []);

  useEffect(() => {
    // Filter songs based on selected channel
    if (selectedChannel) {
      const filtered = songs.filter(s => s.channelId?._id === selectedChannel);
      setFilteredSongs(filtered);
    } else {
      // If no channel selected, show all songs
      setFilteredSongs(songs);
    }
  }, [selectedChannel, songs]);

  const fetchSongs = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/latest-song");
      // DESCENDING ORDER - latest song pehle
      const sortedSongs = res.data.sort((a, b) => 
        new Date(b.updatedAt || b.date || b.createdAt) - new Date(a.updatedAt || a.date || a.createdAt)
      );
      setSongs(sortedSongs);
      setFilteredSongs(sortedSongs); // Initialize filtered songs with all songs
    } catch (err) {
      console.log(err);
    }
  };

  const fetchChannels = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/channels");
      setChannels(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChannelChange = (e) => {
    const channelId = e.target.value;
    setSelectedChannel(channelId);

    const song = songs.find((s) => s.channelId?._id === channelId);
    if (song) {
      setFormData({ SongName: song.SongName, Link: song.Link });
      setEditingId(song._id);
    } else {
      setFormData({ SongName: "", Link: "" });
      setEditingId(null);
    }
  };

  const handleInputChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/latest-song/${editingId}`, {
          ...formData,
          channelId: selectedChannel
        });
      } else {
        await axios.post("http://localhost:5000/api/latest-song", {
          ...formData,
          channelId: selectedChannel
        });
      }

      fetchSongs();
      setFormData({ SongName: "", Link: "" });
      setSelectedChannel("");
      setEditingId(null);
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  const handleEdit = (song) => {
    setSelectedChannel(song.channelId?._id);
    setFormData({ SongName: song.SongName, Link: song.Link });
    setEditingId(song._id);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/latest-song/${id}`);
      fetchSongs();
      setFormData({ SongName: "", Link: "" });
      setEditingId(null);
      setSelectedChannel("");
    } catch (err) {
      console.log(err);
    }
  };

  // Function to convert regular YouTube URL to embed URL
  const convertToEmbedUrl = (url) => {
    if (!url) return '';
    
    // If it's already an embed URL, return as is
    if (url.includes('youtube.com/embed')) {
      return url;
    }
    
    // Extract video ID from various YouTube URL formats
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    
    if (match && match[2].length === 11) {
      return `https://www.youtube.com/embed/${match[2]}`;
    }
    
    return url;
  };

  // Function to clear filter and show all songs
  const clearFilter = () => {
    setSelectedChannel("");
    setFormData({ SongName: "", Link: "" });
    setEditingId(null);
  };

  return (
    <div className="space-y-10">
      {/* Form */}
      <div className="max-w-10xl mx-auto bg-[#F5F5F5] rounded-2xl shadow-lg p-8 border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Update / Add Latest Song
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <div>
            <label className="block text-sm font-medium text-gray-600">
              Channel
            </label>
            <select
              value={selectedChannel}
              onChange={handleChannelChange}
              className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            >
              <option value="">Select Channel</option>
              {channels.map((ch) => (
                <option key={ch._id} value={ch._id}>
                  {ch.Channelname}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600">
              Title
            </label>
            <input
              type="text"
              name="SongName"
              value={formData.SongName}
              onChange={handleInputChange}
              placeholder="Enter latest song name"
              className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-600">
              YouTube Link
            </label>
            <input
              type="text"
              name="Link"
              value={formData.Link}
              onChange={handleInputChange}
              placeholder="Paste YouTube link (regular or embed)"
              className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              You can paste regular YouTube URL (https://www.youtube.com/watch?v=VIDEO_ID) or embed URL
            </p>
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-all duration-300 shadow-md"
            >
              Save / Update Song
            </button>
          </div>
        </form>
      </div>

      {/* Table with Video Preview */}
      <div className="bg-[#F5F5F5] rounded-2xl shadow-lg p-6 border border-gray-100">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-gray-800">
            Channels & Songs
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

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
            <thead className="bg-blue-50 text-gray-700 text-left">
              <tr>
                <th className="px-4 py-3 border">S.No</th>
                <th className="px-4 py-3 border">Channel Name</th>
                <th className="px-4 py-3 border">Latest Song</th>
                <th className="px-4 py-3 border">Video Preview</th>
                <th className="px-4 py-3 border">Date & Time</th>
                <th className="px-4 py-3 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredSongs
                .filter((s) => s.channelId && channels.some((ch) => ch._id === s.channelId._id))
                .map((s, index) => (
                  <tr key={s._id} className="hover:bg-gray-50 transition duration-200">
                    <td className="px-4 py-3 border">{index + 1}</td>
                    <td className="px-4 py-3 border">{s.channelId?.Channelname}</td>
                    <td className="px-4 py-3 border">{s.SongName}</td>
                    <td className="px-4 py-3 border">
                      {s.Link && (
                        <div className="w-48 h-27">
                          <iframe
                            src={convertToEmbedUrl(s.Link)}
                            title={s.SongName}
                            className="w-full h-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          ></iframe>
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3 border">
                      {s.updatedAt
                        ? new Date(s.updatedAt).toLocaleString("en-IN", {
                          year: "numeric",
                          month: "numeric",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                          hour12: true,
                        })
                        : "N/A"}
                    </td>
                    <td className="px-4 py-3 border space-x-2">
                      <button
                        onClick={() => handleEdit(s)}
                        className="px-3 py-1 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(s._id)}
                        className="px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-700 transition"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
          
          {filteredSongs.length === 0 && (
            <p className="text-center text-gray-500 py-6">
              {selectedChannel ? "No songs found for this channel." : "No songs available."}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default MannageLatestSong;