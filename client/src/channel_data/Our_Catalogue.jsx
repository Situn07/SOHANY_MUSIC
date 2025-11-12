import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

const Our_Catalogue = () => {
  const { channelId } = useParams();
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [open, setOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [products, setProducts] = useState([]);
  const itemsPerPage = 10;

  // Fetch catalogue from backend
  useEffect(() => {
    const fetchCatalogue = async () => {
      try {
        const url = channelId
          ? `http://localhost:5000/api/catalogue/channel/${channelId}`
          : `http://localhost:5000/api/catalogue`;
        const res = await axios.get(url);
        console.log("Catalogue Data:", res.data); // Debug
        setProducts(res.data);
      } catch (error) {
        console.error("Error fetching catalogue:", error);
      }
    };
    fetchCatalogue();
  }, [channelId]);

  // Reset page when search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [search]);

  // YouTube Video ID extract function
  const getYouTubeVideoID = (url) => {
    if (!url) return null;
    const regex = /(?:youtube\.com\/.*v=|youtu\.be\/)([^&?]+)/;
    const match = url.match(regex);
    return match ? match[1] : null;
  };

  // YouTube thumbnail URL generator 
  const getYouTubeThumbnail = (url) => {
    const videoId = getYouTubeVideoID(url);
    if (!videoId) return '';
    return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
  };

  // Filter by search
  const filteredProducts = products.filter((item) =>
    item.SongName.toLowerCase().includes(search.toLowerCase())
  );

  // Pagination 
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = filteredProducts.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  return (
    <div className="w-full mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8 md:py-10 
                bg-gradient-to-b from-gray-50 via-indigo-50 to-white 
                shadow-sm rounded-lg">

      <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-medium text-center mb-6 sm:mb-8 md:mb-10 
               tracking-wider text-black-400 
               drop-shadow-[0_0_10px_#06b6d4]">
        Our Catalogue
      </h1>

      {/* Search Box */}
      <div className="flex justify-center mb-6 sm:mb-8 md:mb-10">
        <input
          type="text"
          placeholder="Search by song name..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setCurrentPage(1);
          }}
          className="w-full max-w-md sm:max-w-lg md:max-w-xl px-3 sm:px-4 py-2 sm:py-3 
                 border border-gray-300 rounded-xl shadow-sm 
                 focus:outline-none focus:ring-2 focus:ring-indigo-500 
                 text-sm sm:text-base md:text-lg text-gray-800 bg-white"
        />
      </div>

      {/* Product Grid - */}
      <div className="grid gap-4 sm:gap-5 md:gap-6 grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
        {currentItems.length > 0 ? (
          currentItems.map((item) => {
            const thumbnailUrl = getYouTubeThumbnail(item.Link) || item.ThumbnailUrl;
            
            return (
              <div
                key={item._id}
                className="cursor-pointer rounded-xl w-full shadow-md overflow-hidden 
                     hover:shadow-xl hover:scale-105 transition duration-300 bg-white
                     flex flex-col h-full" // Added flex and h-full for consistent height
                onClick={() => {
                  setSelectedItem(item);
                  setOpen(true);
                }}
              >
                {/* THUMBNAIL - FIXED HEIGHT */}
                <div className="w-full aspect-video overflow-hidden"> 
                  <img
                    src={thumbnailUrl}
                    alt={item.SongName}
                    className="w-full h-full object-cover" // Changed to consistent height
                    onError={(e) => {
                      console.log("Thumbnail failed, trying fallback...");
                      
                      if (thumbnailUrl === getYouTubeThumbnail(item.Link)) {
                        e.target.src = item.ThumbnailUrl;
                      } else {
                        e.target.src = 'https://via.placeholder.com/300x200/4F46E5/FFFFFF?text=No+Thumbnail';
                      }
                    }}
                  />
                </div>
                <div className="p-2 sm:p-3 flex-grow flex items-center justify-center"> {/* Added flex-grow for consistent text alignment */}
                  <h2 className="text-sm sm:text-base md:text-lg font-medium text-gray-900 text-center line-clamp-2">
                    {item.SongName}
                  </h2>
                </div>
              </div>
            );
          })
        ) : (
          <div className="col-span-full text-center text-base sm:text-lg md:text-xl font-medium text-gray-600 py-8 sm:py-10">
            🚫 No results found
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-wrap justify-center items-center mt-8 sm:mt-10 md:mt-12 gap-1 sm:gap-2 md:gap-3">
          <button
            onClick={() => handlePageChange(1)}
            disabled={currentPage === 1}
            className="px-2 sm:px-3 md:px-4 py-1 sm:py-2 border rounded-lg text-xs sm:text-sm md:text-base font-medium 
                   shadow-sm transition-all duration-200 
                   disabled:opacity-50 disabled:cursor-not-allowed
                   hover:bg-indigo-50 hover:border-indigo-400"
          >
            First
          </button>
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-2 sm:px-3 md:px-4 py-1 sm:py-2 border rounded-lg text-xs sm:text-sm md:text-base font-medium 
                   shadow-sm transition-all duration-200 
                   disabled:opacity-50 disabled:cursor-not-allowed
                   hover:bg-indigo-50 hover:border-indigo-400"
          >
            Previous
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => handlePageChange(page)}
              className={`w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 flex items-center justify-center border rounded-lg 
                      text-xs sm:text-sm md:text-base font-medium shadow-sm transition-all duration-200
            ${page === currentPage
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "hover:bg-indigo-100 hover:border-indigo-400"
                }`}
            >
              {page}
            </button>
          ))}

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-2 sm:px-3 md:px-4 py-1 sm:py-2 border rounded-lg text-xs sm:text-sm md:text-base font-medium 
                   shadow-sm transition-all duration-200 
                   disabled:opacity-50 disabled:cursor-not-allowed
                   hover:bg-indigo-50 hover:border-indigo-400"
          >
            Next
          </button>
          <button
            onClick={() => handlePageChange(totalPages)}
            disabled={currentPage === totalPages}
            className="px-2 sm:px-3 md:px-4 py-1 sm:py-2 border rounded-lg text-xs sm:text-sm md:text-base font-medium 
                   shadow-sm transition-all duration-200 
                   disabled:opacity-50 disabled:cursor-not-allowed
                   hover:bg-indigo-50 hover:border-indigo-400"
          >
            Last
          </button>
        </div>
      )}

      {/* Video Modal */}
      {open && selectedItem && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-3 sm:p-4">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          ></div>

          <div className="relative bg-white rounded-xl shadow-2xl border w-full max-w-2xl lg:max-w-4xl p-2 z-50">
            <button
              className="absolute top-[-0px]   right-0 bg-red-600 text-white w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center rounded-full shadow-md hover:bg-red-700 text-sm sm:text-base"
              onClick={() => setOpen(false)}
            >
              ✕
            </button>

            <iframe
              className="w-full h-[200px] sm:h-[300px] md:h-[400px] lg:h-[500px] rounded-lg"
              src={`https://www.youtube.com/embed/${getYouTubeVideoID(selectedItem.Link)}?autoplay=1`}
              title={selectedItem.SongName}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
};

export default Our_Catalogue;