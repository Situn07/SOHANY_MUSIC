import axios from "axios";
import React, { useEffect, useState } from "react";

const ViewContact = () => {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    fetchContact()
  }, []); 

  const fetchContact = async()=>{
    try {
    const savedContacts = await axios.get("http://localhost:5000/api/contactus/");
    setContacts(savedContacts.data);
    } catch (err) {
      console.log(err);
      
    }
  }


  return (
    <div className="min-h-screen  py-10 px-5">
      <div className="max-w-10xl mx-auto bg-[#F5F5F5] shadow-2xl rounded-2xl p-8">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Contact List
        </h1>

        {contacts.length === 0 ? (
          <p className="text-center text-gray-600">No contacts found.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border border-gray-200 rounded-lg overflow-hidden shadow-md">
              <thead className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
                <tr>
                  <th className="px-4 py-3 text-left">Sl. No.</th>
                  <th className="px-4 py-3 text-left">Name</th>
                  <th className="px-4 py-3 text-left">Email</th>
                  <th className="px-4 py-3 text-left">Phone</th>
                  <th className="px-4 py-3 text-left">Subject</th>
                  <th className="px-4 py-3 text-left">Message</th>
                  <th className="px-4 py-3 text-left">File</th>
                  <th className="px-4 py-3 text-left">Date & Time</th>
                  
                </tr>
              </thead>
              <tbody>
                {contacts.map((contact, index) => (
                  <tr
                    key={contact._id}
                    className="border-b hover:bg-gray-50 transition"
                  >
                    <td className="px-4 py-3">{index + 1}</td>
                    <td className="px-4 py-3">{contact.name}</td>
                    <td className="px-4 py-3">{contact.email}</td>
                    <td className="px-4 py-3">{contact.phone}</td>
                    <td className="px-4 py-3">{contact.subject || "-"}</td>
                    <td className="px-4 py-3">{contact.message}</td>
                    <td className="px-4 py-3 text-blue-600">
                      {contact.file ? contact.file : "-"}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                        {contact.date
                        ? new Date(contact.updatedAt).toLocaleString("en-IN", {
                          year: "numeric",
                          month: "numeric",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                          hour12: true,
                        })
                        : "N/A"}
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

export default ViewContact;
