import React, { useEffect, useState } from "react";

const Gallery = () => {
  const [galleryData, setGalleryData] = useState([]);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/gallery");
        const data = await res.json();
        if (data.success) setGalleryData(data.data);
      } catch (err) {
        console.error("Error fetching gallery:", err);
      }
    };
    fetchGallery();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <div className="flex-1 p-4 sm:p-6 md:p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {galleryData.length === 0 ? (
            <div className="bg-white w-full sm:w-[300px] rounded-xl shadow-lg p-6 flex flex-col items-center justify-center border border-gray-200 col-span-full">
              <div className="w-full h-40 flex items-center justify-center bg-gray-100 rounded-md mb-4">
                <span className="text-gray-400 font-medium">Image not available</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-800">No images found</h3>
            </div>
          ) : (
            galleryData.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden"
              >
                <div className="relative w-full h-52 sm:h-56 md:h-60 lg:h-64">
                  {item.imageUrl ? (
                    <img
                      src={`http://localhost:5000${item.imageUrl}`}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
                      <span className="text-gray-400 font-medium">Image not available</span>
                    </div>
                  )}
                </div>

                <div className="p-3 flex-1 flex flex-col justify-end">
                  <h3 className="text-base font-semibold text-gray-800 truncate text-center">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
