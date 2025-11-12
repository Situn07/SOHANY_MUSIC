import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaPhone, FaYoutube } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { AiTwotoneMail } from "react-icons/ai";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-[#0A0A25] via-cyan-700 to-[#E30635] text-white w-full overflow-x-hidden">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-start">
          
          {/* Left: Logo & Description */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-4">
            <Link to="/" className="flex justify-center md:justify-start">
              <img
                src={"/src/images/sohany_official.png"}
                alt="Sohany Official"
                className="h-32 w-32 lg:h-36 lg:w-36 object-contain transition-transform duration-300 hover:scale-105"
              />
            </Link>
            <p className="text-gray-200 text-base lg:text-lg leading-relaxed max-w-md font-medium">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Doloremque, quasi. We bring the best music experience to our audience.
            </p>
          </div>

          {/* Center: Quick Links */}
          <div className="flex flex-col items-center md:items-center space-y-4">
            <h2 className="text-xl lg:text-2xl font-bold text-white">Quick Links</h2>
            <ul className="flex flex-col space-y-3 lg:space-y-4 text-center">
              {[
                { path: "/", label: "Home" },
                { path: "/gallery", label: "Gallery" },
                { path: "/contact", label: "Contact Us" }
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-base lg:text-lg font-medium text-gray-200 hover:text-white transition-colors duration-300 px-4 py-2 rounded-lg hover:bg-white/10 block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Contact Us */}
          <div className="flex flex-col items-center md:items-start md:ml-16 lg:ml-20">
            <h2 className="text-xl lg:text-2xl font-bold mb-6 w-full text-center md:text-left">Contact Us</h2>
            
            {/* Contact Info - Aligned to start from same point */}
            <div className="space-y-4 w-full">
              <div className="flex items-center justify-center md:justify-start">
                <FaLocationDot size={22} className="mr-3 flex-shrink-0" />
                <span className="text-lg font-medium">123 Sohany Street, Music City</span>
              </div>
              <div className="flex items-center justify-center md:justify-start">
                <FaPhone size={22} className="mr-3 flex-shrink-0" />
                <span className="text-lg font-medium cursor-pointer">+91 8328913722</span>
              </div>
              <div className="flex items-center justify-center md:justify-start">
                <AiTwotoneMail size={22} className="mr-3 flex-shrink-0" />
                <a 
                  href="mailto:sohany@123gmail.com"
                  className="text-lg font-medium cursor-pointer hover:text-white/80 transition"
                >
                  sohany@123gmail.com
                </a>
              </div>
            </div>

            {/* Social Icons - Aligned to start from same point as contact info */}
            <div className="flex gap-6 text-2xl mt-6 w-full justify-center md:justify-start">
              <a
                href="https://www.facebook.com/sohanymusic"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-blue-600 transition transform hover:scale-110"
              >
                <FaFacebookF />
              </a>
              <a
                href="https://www.instagram.com/sohanymusic"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-pink-500 transition transform hover:scale-110"
              >
                <FaInstagram />
              </a>
              <a
                href="https://www.youtube.com/@sohanymusic"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-red-500 transition transform hover:scale-110"
              >
                <FaYoutube />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="text-center">
            <p className="text-gray-200 text-sm lg:text-base font-medium">
              © 2025 Sohany Music. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;