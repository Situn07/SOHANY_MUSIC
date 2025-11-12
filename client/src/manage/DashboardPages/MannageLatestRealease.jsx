import React, { useState, useEffect } from "react";
import axios from "axios";

const MannageLatestRealease = () => {
  const [channels, setChannels] = useState([]);
  const [releases, setReleases] = useState([]);
  const [filteredReleases, setFilteredReleases] = useState([]); // New state for filtered releases
  const [selectedChannel, setSelectedChannel] = useState("");
  const [formData, setFormData] = useState({
    SongName: "",
    ThumbnailUrl: "",
    Link: "",
  });
  const [editingId, setEditingId] = useState(null);
  
  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(5); 

  useEffect(() => {
    fetchChannels();
    fetchReleases();
  }, []);

  useEffect(() => {
  
    if (selectedChannel) {
      const filtered = releases.filter(rel => rel.channelId?._id === selectedChannel);
      setFilteredReleases(filtered);
    } else {
      
      setFilteredReleases(releases);
    }
    setCurrentPage(1); 
  }, [selectedChannel, releases]);

  const fetchChannels = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/channels");
      setChannels(res.data);
    } catch (err) {
      console.error("Error fetching channels:", err);
    }
  };

  const fetchReleases = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/releases");
      
      const sortedReleases = res.data.sort((a, b) => 
        new Date(b.updatedAt || b.date || b.createdAt) - new Date(a.updatedAt || a.date || a.createdAt)
      );
      setReleases(sortedReleases);
      setFilteredReleases(sortedReleases); 
    } catch (err) {
      console.error("Error fetching releases:", err);
    }
  };

  const handleChannelChange = (e) => {
    setSelectedChannel(e.target.value);
  };

  const handleInputChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedChannel) return alert("Please select a channel!");

    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/releases/${editingId}`, {
          ...formData,
          channelId: selectedChannel,
        });
      } else {
        await axios.post("http://localhost:5000/api/releases", {
          ...formData,
          channelId: selectedChannel,
        });
      }

      fetchReleases();
      setFormData({ SongName: "", ThumbnailUrl: "", Link: "" });
      setSelectedChannel("");
      setEditingId(null);
    } catch (err) {
      console.error("Error saving release:", err);
    }
  };

  const handleEdit = (release) => {
    setFormData({
      SongName: release.SongName,
      ThumbnailUrl: release.ThumbnailUrl,
      Link: release.Link,
    });
    setSelectedChannel(release.channelId._id);
    setEditingId(release._id);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/releases/${id}`);
      fetchReleases();
      
      if (currentItems.length === 1 && currentPage > 1) {
        setCurrentPage(currentPage - 1);
      }
    } catch (err) {
      console.error("Error deleting release:", err);
    }
  };

  // Function to clear filter and show all releases
  const clearFilter = () => {
    setSelectedChannel("");
    setFormData({ SongName: "", ThumbnailUrl: "", Link: "" });
    setEditingId(null);
  };

  // Pagination logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredReleases.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredReleases.length / itemsPerPage);

  // Change page
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // Generate page numbers
  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }

  return (
    <div className="space-y-10">
      {/* Form Section */}
      <div className="bg-[#F5F5F5] rounded-2xl shadow-lg p-8 border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          {editingId ? "Edit Release" : "Add Latest Release"}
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
              placeholder="Enter release title"
              className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600">
              Thumbnail URL
            </label>
            <input
              type="text"
              name="ThumbnailUrl"
              value={formData.ThumbnailUrl}
              onChange={handleInputChange}
              placeholder="Paste thumbnail image URL"
              className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600">
              YouTube Embed Link
            </label>
            <input
              type="text"
              name="Link"
              value={formData.Link}
              onChange={handleInputChange}
              placeholder="Paste YouTube embed link"
              className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-all duration-300 shadow-md"
            >
              {editingId ? "Update Release" : "Add Release"}
            </button>
          </div>
        </form>
      </div>

      {/* Table Section */}
      <div className="bg-[#F5F5F5] rounded-2xl shadow-lg p-6 border border-gray-100">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-gray-800">
            {selectedChannel ? `Releases for Selected Channel` : `All Releases`}
          </h3>
          {selectedChannel && (
            <button
              onClick={clearFilter}
              className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 transition"
            >
              Show All Releases
            </button>
          )}
        </div>

        {filteredReleases.length === 0 ? (
          <p className="text-gray-500 text-center py-6">
            {selectedChannel ? "No releases found for this channel." : "No releases available."}
          </p>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
                <thead className="bg-blue-50 text-gray-700 text-left">
                  <tr>
                    <th className="px-4 py-3 border">S.No</th>
                    {/* <th className="px-4 py-3 border">Thumbnail</th> */}
                    <th className="px-4 py-3 border">Title</th>
                    <th className="px-4 py-3 border">Channel</th>
                    <th className="px-4 py-3 border">Date</th>
                    <th className="px-4 py-3 border text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {currentItems.map((rel, index) => (
                    <tr
                      key={rel._id}
                      className="hover:bg-gray-50 transition duration-200"
                    >
                      <td className="px-4 py-3 border">{indexOfFirstItem + index + 1}</td>
                      {/* <td className="px-4 py-3 border">
                        {rel.ThumbnailUrl ? (
                          <img
                            src={rel.ThumbnailUrl}
                            alt={rel.SongName}
                            className="w-16 h-12 object-cover rounded-md"
                            onError={(e) => {
                              e.target.src = 'https://via.placeholder.com/64x48?text=No+Image';
                            }}
                          />
                        ) : (
                          <div className="w-16 h-12 bg-gray-200 rounded-md flex items-center justify-center text-xs text-gray-500">
                            No Image
                          </div>
                        )}
                      </td> */}
                      <td className="px-4 py-3 border">{rel.SongName}</td>
                      <td className="px-4 py-3 border">
                        {rel.channelId?.Channelname || "No Channel"}
                      </td>
                      <td className="px-4 py-3 border">
                        {rel.updatedAt
                          ? new Date(rel.updatedAt).toLocaleString("en-IN", {
                              year: "numeric",
                              month: "numeric",
                              day: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                              hour12: true,
                            })
                          : "N/A"}
                      </td>
                      <td className="px-4 py-3 border text-center space-x-2">
                        <button
                          onClick={() => handleEdit(rel)}
                          className="px-3 py-1 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 transition"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(rel._id)}
                          className="px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-700 transition"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center mt-6 space-x-2">
                <button
                  onClick={() => paginate(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`px-4 py-2 rounded-lg border ${
                    currentPage === 1
                      ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                      : "bg-white text-gray-700 hover:bg-gray-50 border-gray-300"
                  }`}
                >
                  Previous
                </button>

                {pageNumbers.map((number) => (
                  <button
                    key={number}
                    onClick={() => paginate(number)}
                    className={`px-4 py-2 rounded-lg border ${
                      currentPage === number
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-white text-gray-700 hover:bg-gray-50 border-gray-300"
                    }`}
                  >
                    {number}
                  </button>
                ))}

                <button
                  onClick={() => paginate(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`px-4 py-2 rounded-lg border ${
                    currentPage === totalPages
                      ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                      : "bg-white text-gray-700 hover:bg-gray-50 border-gray-300"
                  }`}
                >
                  Next
                </button>
              </div>
            )}

            {/* Page info */}
            {/* <div className="text-center mt-4 text-gray-600">
              Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredReleases.length)} of {filteredReleases.length} entries
            </div> */}
          </>
        )}
      </div>
    </div>
  );
};

export default MannageLatestRealease;