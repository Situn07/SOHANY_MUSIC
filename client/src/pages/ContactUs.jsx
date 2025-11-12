import React, { useState } from 'react';
import OurChannel from './OurChannel';

const ContactUs = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !email || !message) {
      alert("Please fill in all required fields (Name, Email, Message).");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("name", name);
      formData.append("email", email);
      formData.append("phone", phone);
      formData.append("subject", subject);
      formData.append("message", message);
      if (file) formData.append("file", file);

      const response = await fetch("http://localhost:5000/api/contactus/", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        alert("Your message has been submitted successfully!");
        setName("");
        setEmail("");
        setPhone("");
        setSubject("");
        setMessage("");
        setFile(null);
      } else {
        alert(data.message || "Failed to submit message.");
      }
    } catch (err) {
      console.error("Error submitting form:", err);
      alert("Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-200 to-gray-100">
      <div>
        <div className="max-w-4xl mx-auto p-8 bg-white shadow-2xl rounded-2xl transition-all duration-300 hover:shadow-blue-200 mb-[-50px]">
          <h1 className="text-4xl font-extrabold mb-2 text-center bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">
            Contact Us
          </h1>
          <hr className="border-blue-400 mx-auto w-1/5 mb-6" />

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div>
              <label className="block text-gray-800 font-semibold mb-2">Name</label>
              <input
                type="text"
                className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                placeholder="Enter your full name"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-800 font-semibold mb-2">Email</label>
              <input
                type="email"
                className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-gray-800 font-semibold mb-2">Phone</label>
              <input
                type="text"
                className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200"
                value={phone}
                pattern="[0-9]{10}"
                minLength="10"
                maxLength="10"
                required
                onChange={(e) => setPhone(e.target.value)}
                placeholder="10-digit phone number"
              />
            </div>

            {/* Subject */}
            <div>
              <label className="block text-gray-800 font-semibold mb-2">Subject</label>
              <input
                type="text"
                className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Subject of your message"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-gray-800 font-semibold mb-2">Message</label>
              <textarea
                className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200"
                rows="5"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                placeholder="Write your message here..."
              ></textarea>
            </div>

            {/* File Upload */}
            <div>
              <label className="block text-gray-800 font-semibold mb-2">Upload MP3 File (max 15MB)</label>
              <input
                type="file"
                accept=".mp3"
                onChange={(e) => setFile(e.target.files[0])}
                className="w-full border border-gray-300 p-2 rounded-lg cursor-pointer file:mr-4 file:py-2 file:px-4
                file:rounded-full file:border-0 file:text-sm file:font-semibold
                file:bg-blue-600 file:text-white hover:file:bg-blue-700"
              />
            </div>

            {/* Submit Button */}
            <div className="text-center">
              <button
                type="submit"
                disabled={loading}
                className="px-8 py-3 w-full md:w-1/3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                {loading ? "Submitting..." : "Submit"}
              </button>
            </div>
          </form>
        </div>

        <div className="mt-1">
          <OurChannel />
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
