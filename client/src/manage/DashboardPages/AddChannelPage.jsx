import React, { useState, useEffect } from "react";
import axios from "axios";

const AddChannelPage = () => {
  const [formData, setFormData] = useState({
    Channelname: "",
    thumbnail: null,
  });
  const [channels, setChannels] = useState([]);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchChannels();
  }, []);

  const fetchChannels = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/channels");
      // DESCENDING ORDER - latest channel pehle
      const sortedChannels = res.data.sort((a, b) => 
        new Date(b.date || b.createdAt) - new Date(a.date || a.createdAt)
      );
      setChannels(sortedChannels);
    } catch (err) {
      console.error("Error fetching channels:", err);
    }
  };

  // ... rest of your AddChannelPage code remains same
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      thumbnail: e.target.files[0],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.Channelname) return;

    const data = new FormData();
    data.append("Channelname", formData.Channelname);
    if (formData.thumbnail) {
      data.append("thumbnail", formData.thumbnail);
    }

    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/channels/${editingId}`, data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        setEditingId(null);
      } else {
        await axios.post("http://localhost:5000/api/channels", data, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

      fetchChannels();
      setFormData({ Channelname: "", thumbnail: null });
      document.getElementById("thumbnailInput").value = "";
    } catch (err) {
      console.error("Error saving channel:", err);
    }
  };

  const handleEdit = (channel) => {
    setEditingId(channel._id);
    setFormData({
      Channelname: channel.Channelname,
      thumbnail: null,
    });
    document.getElementById("thumbnailInput").value = "";
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/channels/${id}`);
      fetchChannels();
    } catch (err) {
      console.error("Error deleting channel:", err);
    }
  };

  return (
    <div className="max-w-10xl mx-auto space-y-12">
      {/* FORM SECTION */}
      <div className="bg-[#F5F5F5] rounded-2xl shadow-lg p-8 border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          {editingId ? "Edit Channel" : "Add Channel"}
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <div>
            <label className="block text-sm font-medium text-gray-600">
              Name
            </label>
            <input
              type="text"
              name="Channelname"
              value={formData.Channelname}
              onChange={handleChange}
              placeholder="Channel name"
              className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600">
              Channel Logo
            </label>
            <input
              id="thumbnailInput"
              type="file"
              name="thumbnail"
              accept="image/*"
              onChange={handleFileChange}
              className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-all duration-300 shadow-md"
            >
              {editingId ? "Update Channel" : "Add Channel"}
            </button>
          </div>
        </form>
      </div>

      {/* CHANNEL LIST */}
      <div className="bg-[#F5F5F5] rounded-2xl shadow-lg p-8 border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Channel List
        </h2>

        {channels.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
              <thead className="bg-gray-100 text-gray-700">
                <tr>
                  <th className="px-4 py-2 text-left border">Sl No</th>
                  <th className="px-4 py-2 text-left border">Channel Name</th>
                  <th className="px-4 py-2 text-left border">Logo</th>
                  <th className="px-4 py-2 text-left border">Date Added</th>
                  <th className="px-4 py-2 text-center border">Actions</th>
                </tr>
              </thead>
              <tbody>
                {channels.map((ch, index) => (
                  <tr key={ch._id} className="hover:bg-gray-50">
                    <td className="px-4 py-2 border">{index + 1}</td>
                    <td className="px-4 py-2 border">{ch.Channelname}</td>
                    <td className="px-4 py-2 border">
                      {ch.thumbnailUrl ? (
                        <img
                          src={`http://localhost:5000${ch.thumbnailUrl}`}
                          alt="thumbnail"
                          className="w-16 h-16 object-cover rounded"
                        />
                      ) : (
                        <span className="text-gray-400">No Image</span>
                      )}
                      
                    </td>
                    <td className="px-4 py-2 border">
                      {new Date(ch.date).toLocaleString()}
                    </td>
                    <td className="px-4 py-2 border text-center space-x-2">
                      <button
                        onClick={() => handleEdit(ch)}
                        className="px-3 py-1 rounded bg-green-500 text-white hover:bg-green-600"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(ch._id)}
                        className="px-3 py-1 rounded bg-red-500 text-white hover:bg-red-600"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-center text-gray-500">No channels added yet.</p>
        )}
      </div>
    </div>
  );
};

export default AddChannelPage;