import React from 'react'
import { FaFacebookF, FaInstagram, FaYoutube } from 'react-icons/fa'
import { Link } from 'react-router-dom'

const OurChannel = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray to-[#F5EFE6] py-12">
      {/* Channels Section */}
      <div>
        <h2 className="text-4xl font-extrabold text-center mt-6 bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">
          Our Channels
        </h2>
        <hr className="border-blue-400 mx-auto w-24 my-4" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto mt-10 px-6">
          {[
            {
              title: 'Sohany Music',
              facebook: 'https://www.facebook.com/sohanymusic',
              instagram: 'https://www.instagram.com/sohanymusic',
              youtube: 'https://www.youtube.com/@sohanymusic',
            },
            {
              title: 'Sohany Bhakti',
              facebook: 'https://www.facebook.com/sohanybhakti',
              instagram: 'https://www.instagram.com/sohanybhakti',
              youtube: 'https://www.youtube.com/@sohanybhakti',
            },
            {
              title: 'Ama Odia Gita',
              facebook: 'https://www.facebook.com/sohanyclassic',
              instagram: 'https://www.instagram.com/amaodiagitaofficial',
              youtube: 'https://www.youtube.com/@amaodiagitaofficial',
            },
            {
              title: 'Sohany Sambalpuri',
              facebook: 'https://www.facebook.com/sohanysambalpuri',
              instagram: 'https://www.instagram.com/sohanysambalpuri',
              youtube: 'https://www.youtube.com/@sohanysambalpuri',
            },
          ].map((channel, index) => (
            <div
              key={index}
              className="flex flex-col items-center shadow-lg bg-gray p-8 rounded-2xl hover:shadow-2xl transition-all duration-300 hover:scale-105 bg-[#8DBCC7]"
            >
              <h1 className="text-2xl md:text-3xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">
                {channel.title}
              </h1>
              <div className="flex gap-6 text-3xl text-gray-600">
                <Link to={channel.facebook} target="_blank" className="hover:text-blue-500 transition">
                  <FaFacebookF />
                </Link>
                <Link to={channel.instagram} target="_blank" className="hover:text-pink-500 transition">
                  <FaInstagram />
                </Link>
                <Link to={channel.youtube} target="_blank" className="hover:text-red-600 transition">
                  <FaYoutube />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Info Section */}
      <div className="mt-20">
        <h2 className="text-4xl font-extrabold text-center bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">
          Contact Information
        </h2>
        <hr className="border-blue-400 mx-auto w-24 my-4" />
        <div className="max-w-3xl mx-auto text-center text-lg md:text-xl text-gray-700 px-6">
          <p className="font-semibold mb-4">Feel free to reach out to us through any of the following ways:</p>
          <p className="mb-2">
            <span className="font-bold">Address:</span> 123 Sohany Street, Music City, SM 12345
          </p>
          <p>
            <span className="font-bold">Mobile:</span> +91 12345 67890
          </p>
        </div>
      </div>

      {/* Location Section */}
      <div className="mt-20">
        <h2 className="text-4xl font-extrabold text-center bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">
          Our Location
        </h2>
        <hr className="border-blue-400 mx-auto w-24 my-4" />
        <div className="w-full h-[500px] mt-6 rounded-xl overflow-hidden shadow-xl max-w-6xl mx-auto">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119743.45184202757!2d85.66455604231503!3d20.300976163333544!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1909d2d5170aa5%3A0xfc580e2b68b33fa8!2sBhubaneswar%2C%20Odisha!5e0!3m2!1sen!2sin!4v1757579246163!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  )
}

export default OurChannel
