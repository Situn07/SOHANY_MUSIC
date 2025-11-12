import React, { useEffect, useState, useRef } from "react";
import axios from "axios";

const CreateContact = () => {
  const [preview, setPreview] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    profilePicture: null,
  });
  const fileInputRef = useRef(null);
  const [accounts, setAccounts] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/admin/get-users", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setAccounts(res.data.users);
      } catch (err) {
        console.error("Error fetching accounts:", err);
      }
    };


    fetchAccounts();
  }, [token]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  

  // File change handler
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
      setFormData({ ...formData, profilePicture: file });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    try {
      const fd = new FormData();
      fd.append("name", formData.name);
      fd.append("email", formData.email);
      if (formData.password) fd.append("password", formData.password);
      fd.append("phone", formData.phone);
      if (formData.profilePicture) fd.append("profilePicture", formData.profilePicture);

      let res;
      if (editingIndex !== null) {
        res = await axios.put(
          `http://localhost:5000/admin/update-user/${accounts[editingIndex]._id}`,
          fd,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        const updatedAccounts = [...accounts];
        updatedAccounts[editingIndex] = res.data.user;
        setAccounts(updatedAccounts);
        setEditingIndex(null);
        
        
        const currentUser = JSON.parse(localStorage.getItem("user"));
        if (currentUser && currentUser.id === accounts[editingIndex]._id) {
          const updatedUser = {
            ...currentUser,
            name: res.data.user.name,
            email: res.data.user.email,
            phone: res.data.user.phone,
            profilePicture: res.data.user.profilePicture ? `http://localhost:5000${res.data.user.profilePicture}` : ""
          };
          localStorage.setItem("user", JSON.stringify(updatedUser));
          window.location.reload(); 
        }
      } else {
        res = await axios.post("http://localhost:5000/admin/create-router", fd, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setAccounts([...accounts, res.data.user]);
      }

      // Reset
      setFormData({ name: "", email: "", password: "", phone: "", profilePicture: null });
      setPreview(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (err) {
      console.error("Error creating/updating account:", err);
      if (err.response?.status === 403) {
        alert("Access Denied: Only admin can create accounts");
      } else {
        alert("Something went wrong! Check console.");
      }
    }
  };

  const handleEdit = (index) => {
    const account = accounts[index];
    setFormData({ 
      name: account.name || "", 
      email: account.email || "", 
      password: "", 
      phone: account.phone || "", 
      profilePicture: null 
    });
    setEditingIndex(index);
    setPreview(account.profilePicture ? `http://localhost:5000${account.profilePicture}` : null);
  };

  const handleDelete = async (index) => {
    const token = localStorage.getItem("token");
    try {
      await axios.delete(
        `http://localhost:5000/admin/delete-user/${accounts[index]._id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setAccounts(accounts.filter((_, i) => i !== index));
    } catch (err) {
      console.error("Error deleting account:", err);
      alert("Failed to delete account!");
    }
  };

  return (
    <div className="space-y-10">
      {/* Form Section */}
      <div className="max-w-10xl mx-auto bg-[#F5F5F5] rounded-2xl shadow-lg p-8 border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          {editingIndex !== null ? "Edit Account" : "Create Account"}
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
          encType="multipart/form-data"
        >
          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-600">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter name"
              className="mt-1 bg-white w-full rounded-lg border px-4 py-2"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-600">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email"
              className="mt-1 bg-white w-full rounded-lg border px-4 py-2"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-600">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password || ""}
              onChange={handleChange}
              placeholder={editingIndex !== null ? "Enter new password to change" : "Enter password"}
              className="mt-1 bg-white w-full rounded-lg border px-4 py-2"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-gray-600">Phone Number</label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              pattern="[0-9]{10}"
              minLength="10"
              maxLength="10"
              onChange={handleChange}
              placeholder="Enter phone number"
              className="mt-1 bg-white w-full rounded-lg border px-4 py-2"
            />
          </div>

          {/* Profile Picture */}
          <div>
            <label className="block text-sm font-medium text-gray-600">Profile Picture</label>
            <input
              type="file"
              name="profilePicture"
              accept="image/*"
              onChange={handleFileChange}
              ref={fileInputRef}
              className="mt-1 w-full bg-white rounded-lg border px-4 py-2"
            />
            {preview && (
              <div className="mt-2">
                <p className="text-sm text-gray-600 mb-1">Preview:</p>
                <img
                  src={preview}
                  alt="Preview"
                  className="h-16 w-16 object-cover rounded-md border"
                />
              </div>
            )}
          </div>

          {/* Submit Button */}
          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-all"
            >
              {editingIndex !== null ? "Update Account" : "Create Account"}
            </button>
          </div>
        </form>
      </div>

      {/* Accounts Table */}
      <div className="bg-[#F5F5F5] rounded-2xl shadow-lg p-6 border border-gray-100">
        <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">
          Accounts List
        </h3>

        {accounts.length === 0 ? (
          <p className="text-gray-500 text-center py-6">No accounts created yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
              <thead className="bg-blue-50 text-gray-700 text-left">
                <tr>
                  <th className="px-4 py-3 border">S.No</th>
                  <th className="px-4 py-3 border">Name</th>
                  <th className="px-4 py-3 border">Email</th>
                  <th className="px-4 py-3 border">Password</th>
                  <th className="px-4 py-3 border">Phone</th>
                  <th className="px-4 py-3 border">Profile Picture</th>
                  <th className="px-4 py-3 border">Created At</th>

                  <th className="px-4 py-3 border text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {[...accounts].reverse().map((acc, index) => (
                  <tr key={acc._id} className="hover:bg-gray-50 transition">
                    <td className="px-4 py-3 border">{index + 1}</td>
                    <td className="px-4 py-3 border">{acc.name}</td>
                    <td className="px-4 py-3 border">{acc.email}</td>
                    <td className="px-4 py-3 border">
                      {editingIndex === accounts.length - 1 - index ? "" : "********"}
                    </td>
                    <td className="px-4 py-3 border">{acc.phone}</td>
                    <td className="px-4 py-3 border">
                      <img
                        src={
                          acc.profilePicture
                            ? `http://localhost:5000${acc.profilePicture}`
                            : "https://via.placeholder.com/50"
                        }
                        alt="Profile"
                        className="h-12 w-12 object-cover rounded-md border"
                      />
                    </td>
                    <td className="px-4 py-3 border">
                      {acc.createdAt
                        ? new Date(acc.createdAt).toLocaleString("en-GB", {
                          day: "2-digit",
                          month: "2-digit",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                          hour12: true,
                        })
                        : "N/A"}
                    </td>

                    <td className="px-4 py-3 border text-center space-x-2">
                      <button
                        onClick={() => handleEdit(accounts.length - 1 - index)}
                        className="px-3 py-1 bg-yellow-500 text-white rounded-md hover:bg-yellow-600"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(accounts.length - 1 - index)}
                        className="px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-700"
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

export default CreateContact;