import React, { useState, useEffect, useRef } from "react";

const AddGallery = ({ onDataUpdate }) => {
  const [formData, setFormData] = useState({ title: "", image: null });
  const [gallery, setGallery] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/gallery");
        const data = await res.json();
        if (data.success) setGallery(data.data);
      } catch (err) {
        console.error("Error fetching gallery:", err);
      }
    };
    fetchGallery();
  }, []);

  const handleChange = (e) => {
    if (e.target.name === "image") {
      setFormData({ ...formData, image: e.target.files[0] });
    } else {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append("title", formData.title);
    if (formData.image) fd.append("image", formData.image);

    try {
      let res;
      if (editingId) {
        res = await fetch(`http://localhost:5000/api/gallery/update/${editingId}`, {
          method: "PUT",
          body: fd,
        });
      } else {
        res = await fetch("http://localhost:5000/api/gallery/add", {
          method: "POST",
          body: fd,
        });
      }

      const data = await res.json();
      if (data.success) {
        if (editingId) {
          setGallery((prev) =>
            prev.map((item) => (item._id === editingId ? data.data : item))
          );
          setEditingId(null);
        } else {
          setGallery([data.data, ...gallery]);
        }
        setFormData({ title: "", image: null });
        if (fileInputRef.current) fileInputRef.current.value = "";
        
        // ✅ Dashboard ko update karne ke liye call karo
        if (onDataUpdate) {
          onDataUpdate();
        }
      }
    } catch (err) {
      console.error("Error uploading gallery:", err);
    }
  };

  const handleEdit = (item) => {
    setFormData({ title: item.title, image: null });
    setEditingId(item._id);
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`http://localhost:5000/api/gallery/${id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        setGallery((prev) => prev.filter((item) => item._id !== id));
        
        // ✅ Dashboard ko update karne ke liye call karo
        if (onDataUpdate) {
          onDataUpdate();
        }
      }
    } catch (err) {
      console.error("Error deleting gallery item:", err);
    }
  };

  return (
    <div className="space-y-10">
      {/* Form Section */}
      <div className="max-w-10xl mx-auto bg-[#F5F5F5] rounded-2xl shadow-lg p-8 border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          {editingId !== null ? "Edit Gallery Item" : "Add Gallery Item"}
        </h2>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-600">Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter image title"
              className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600">Upload Image</label>
            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleChange}
              className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required={editingId === null}
              ref={fileInputRef}
            />
          </div>

          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-all duration-300 shadow-md"
            >
              {editingId !== null ? "Update Gallery Item" : "Add Gallery Item"}
            </button>
          </div>
        </form>
      </div>

      {/* Gallery Table */}
      <div className="bg-[#F5F5F5] rounded-2xl shadow-lg p-6 border border-gray-100 text-center">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Gallery List</h3>

        {gallery.length === 0 ? (
          <p className="text-gray-500 text-center py-6">No gallery items added yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
              <thead className="bg-blue-50 text-gray-700 text-left">
                <tr>
                  <th className="px-4 py-3 border text-center">S.No</th>
                  <th className="px-4 py-3 border text-center">Image</th>
                  <th className="px-4 py-3 border text-center">Title</th>
                  <th className="px-4 py-3 border text-center">Date & Time</th>
                  <th className="px-4 py-3 border text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {gallery.map((item, index) => (
                  <tr key={item._id} className="hover:bg-gray-50 transition duration-200">
                    <td className="px-4 py-3 border text-center">{index + 1}</td>
                    <td className="px-4 py-3 border text-center">
                      <img
                        src={`http://localhost:5000${item.imageUrl}`}
                        alt={item.title}
                        className="h-12 w-12 object-cover rounded-md border mx-auto"
                      />
                    </td>
                    <td className="px-4 py-3 border text-center">{item.title}</td>
                    <td className="px-4 py-3 border text-center">
                      {new Date(item.createdAt).toLocaleString()}
                    </td>
                    <td className="px-4 py-3 border text-center space-x-2">
                      <button
                        onClick={() => handleEdit(item)}
                        className="px-3 py-1 bg-yellow-500 text-white rounded-md hover:bg-yellow-600 transition"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(item._id)}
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
        )}
      </div>
    </div>
  );
};

export default AddGallery;