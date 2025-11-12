import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Our_Catalogue from "../channel_data/Our_Catalogue";

const ChannelData = () => {
  const [open, setOpen] = useState(false);
  const [channelData, setChannelData] = useState(null);
  const [latestSong, setLatestSong] = useState(null);
  const [latestRelease, setLatestRelease] = useState([]);
  const { channelId } = useParams();
  const [selectedVideo, setSelectedVideo] = useState(null);

  useEffect(() => {
    const fetchChannelData = async () => {
      try {
        const channelRes = await axios.get(
          `http://localhost:5000/api/channels/${channelId}`
        );
        setChannelData(channelRes.data);

        // Latest Song fetch - independent
        try {
          const songRes = await axios.get(
            `http://localhost:5000/api/latest-song/channel/${channelId}`
          );
          if (songRes.data && songRes.data.length > 0) {
            setLatestSong(songRes.data[0]);
          } else {
            setLatestSong(null);
          }
        } catch (songErr) {
          console.error("Error fetching latest song:", songErr);
          setLatestSong(null);
        }

        // Latest Release fetch - independent  
        try {
          const releaseRes = await axios.get(
            `http://localhost:5000/api/releases/channel/${channelId}`
          );
          if (releaseRes.data) {
            setLatestRelease(releaseRes.data);
          } else {
            setLatestRelease([]);
          }
        } catch (releaseErr) {
          console.error("Error fetching latest releases:", releaseErr);
          setLatestRelease([]);
        }
      } catch (err) {
        console.error("Error fetching channel data:", err);
        setChannelData(null);
      }
    };

    fetchChannelData();
  }, [channelId]);

  if (!channelData)
    return <div className="text-center mt-20 text-xl">Loading...</div>;

  const getYouTubeVideoID = (url) => {
    if (!url) return null;
    const regex = /(?:youtube\.com\/.*v=|youtu\.be\/)([^&?]+)/;
    const match = url.match(regex);
    return match ? match[1] : null;
  };

  const latestSongId = latestSong ? getYouTubeVideoID(latestSong.Link) : null;
  const embedSongUrl = latestSongId
    ? `https://www.youtube.com/embed/${latestSongId}?autoplay=1&mute=1&loop=1&playlist=${latestSongId}`
    : "";


  const getYouTubeThumbnail = (url) => {
    const videoId = getYouTubeVideoID(url);
    if (!videoId) return "";

    return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Channel Statistics */}
      {channelData.stats && (
        <div className="w-full mx-auto mt-2 p-4 sm:p-6 md:p-8 bg-[#0f172a] shadow-lg rounded-md h-auto min-h-[280px] sm:min-h-[350px] flex flex-col justify-center">
          <div className="mb-4 sm:mb-6 text-center">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-1 text-white">
              Channel Statistics
            </h1>
            <hr className="border-blue-500 mx-auto w-2/3 sm:w-1/3 md:w-1/5 border-b-2 mb-4" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 md:gap-8 text-center mt-4 sm:mt-8 md:mt-[90px]">
            <div className="p-2">
              <h1 className="text-lg sm:text-xl md:text-2xl font-medium text-blue-300">
                Total Videos
              </h1>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-light text-white">
                {channelData.stats.totalVideos}
              </h2>
            </div>
            <div className="p-2">
              <h1 className="text-lg sm:text-xl md:text-2xl font-medium text-blue-300">
                Subscribers
              </h1>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-light text-emerald-400">
                {channelData.stats.totalSubscribers}
              </h2>
            </div>
            <div className="p-2">
              <h1 className="text-lg sm:text-xl md:text-2xl font-medium text-blue-300">
                Total Views
              </h1>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-light text-white">
                {channelData.stats.totalViews}
              </h2>
            </div>
          </div>
        </div>
      )}

      {/* Latest Song -  */}
      <div className="relative w-full mx-auto mt-4 p-4 sm:p-6 md:p-8 bg-gradient-to-br from-blue-50 via-indigo-50 to-white shadow-md rounded-lg overflow-hidden">

        <div className="absolute -top-20 left-1/4 w-48 h-48 sm:w-60 sm:h-60 md:w-72 md:h-72 bg-indigo-400/30 blur-3xl rounded-full"></div>
        <div className="absolute -top-10 right-1/4 w-40 h-40 sm:w-48 sm:h-48 md:w-60 md:h-60 bg-pink-400/30 blur-3xl rounded-full"></div>

        {latestSong && (
          <div className="absolute top-0 right-0 bg-gradient-to-r from-pink-500 to-indigo-500 text-white px-3 py-1 sm:px-4 sm:py-1 rounded-bl-lg font-bold shadow-md animate-pulse text-sm sm:text-base">
            NEW
          </div>
        )}

        <div className="text-center mb-4 sm:mb-6 relative">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 drop-shadow-[1px_1px_2px_rgba(0,0,0,0.15)]">
            New Release
          </h1>
        </div>

        <div className="relative w-full h-auto max-w-7xl mx-auto flex flex-col lg:flex-row gap-4 sm:gap-6 md:gap-7">


          {/* music playlist  */}
          {/* <div className="flex-shrink-0 w-72 max-h-[680px] overflow-y-auto space-y-4 pr-2 scrollbar-thin scrollbar-thumb-indigo-400 scrollbar-track-indigo-100 rounded-lg p-2 bg-white/30 shadow-inner">
            {[...Array(8)].map((_, index) => (
              <iframe
                key={index}
                className="w-full h-32 rounded-lg shadow-md"
                src="https://www.youtube.com/embed/t8Pd0Ruvt6k?autoplay=0&mute=1"
                title={`Music Track ${index + 1}`}
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                allowFullScreen
              ></iframe>
            ))}
          </div> */}

          {/* Latest Song Video */}
          <div className="relative w-full lg:flex-1 rounded-xl overflow-hidden aspect-video min-h-[300px] sm:min-h-[400px] md:min-h-[500px]">
            {latestSong ? (
              <>
                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-pink-500 to-indigo-500 opacity-50 blur-2xl animate-pulse"></div>
                {embedSongUrl && (
                  <iframe
                    key={embedSongUrl}
                    className="relative w-full h-full rounded-xl shadow-lg"
                    src={embedSongUrl}
                    title="Latest Song"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                )}
              </>
            ) : (
              // Empty state when no latest song
              <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-xl border-2 border-dashed border-gray-300">
                <div className="text-center">
                  <div className="text-6xl text-gray-400 mb-2">🎵</div>
                  <p className="text-gray-500 text-lg">No Latest Song Added</p>
                  <p className="text-gray-400 text-sm mt-1">Add a latest song to display here</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Latest Release  */}
      <div className="w-full mx-auto mt-4 p-4 sm:p-6 md:p-8 bg-gradient-to-br from-indigo-50 to-blue-100 shadow-md rounded-lg">
        <div className="text-center mb-4 sm:mb-6">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-900 drop-shadow-[1px_1px_2px_rgba(0,0,0,0.2)]">
            Latest Release
          </h1>
        </div>

        <div className="overflow-hidden py-2 rounded-lg shadow-md h-[170px] sm:h-[200px] md:h-[250px] lg:h-[320px] w-full relative mt-4 sm:mt-5">
          {latestRelease.length > 0 ? (
            <div className="flex animate-marquee gap-4 sm:gap-6 w-max">
              {latestRelease.concat(latestRelease).map((release, index) => {
                const thumbnailUrl =
                  getYouTubeThumbnail(release.Link) || release.ThumbnailUrl;

                return (
                  <div
                    key={index}
                    className="flex-shrink-0 cursor-pointer flex flex-col items-center"
                    onClick={() => {
                      setSelectedVideo(release.Link);
                      setOpen(true);
                    }}
                  >
                    <img
                      src={thumbnailUrl}
                      alt={release.SongName}
                      className="w-[160px] sm:w-[200px] md:w-[280px] lg:w-[360px] h-[120px] sm:h-[150px] md:h-[200px] lg:h-[260px] object-cover rounded-md shadow-lg hover:scale-105 transition duration-300"
                      onError={(e) => {
                        if (thumbnailUrl === getYouTubeThumbnail(release.Link)) {
                          e.target.src = release.ThumbnailUrl;
                        }
                      }}
                    />
                    <p className="text-center text-sm sm:text-base md:text-lg font-medium text-gray-800 mt-2 max-w-[160px] sm:max-w-[200px] md:max-w-[280px] lg:max-w-[360px] truncate px-2">
                      {release.SongName}
                    </p>
                  </div>
                );
              })}
            </div>
          ) : (
            // Empty state when no releases
            <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-lg border-2 border-dashed border-gray-300">
              <div className="text-center">
                <div className="text-6xl text-gray-400 mb-2">📀</div>
                <p className="text-gray-500 text-lg">No Latest Releases</p>
                <p className="text-gray-400 text-sm mt-1">Add latest releases to display here</p>
              </div>
            </div>
          )}
        </div>

        {/* VIDEO MODAL */}
        {open && selectedVideo && (
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <div
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            ></div>

            <div className="relative bg-white rounded-xl shadow-2xl border w-full max-w-4xl p-2 z-50">
              <button
                className="absolute top-[-0px]   right-0 bg-red-600 text-white w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center rounded-full shadow-md hover:bg-red-700 text-sm sm:text-base"
                onClick={() => setOpen(false)}
              >
                ✕
              </button>

              <iframe
                className="w-full h-[250px] sm:h-[350px] md:h-[400px] lg:h-[500px] rounded-lg"
                src={`https://www.youtube.com/embed/${getYouTubeVideoID(
                  selectedVideo
                )}?autoplay=1`}
                title="Latest Release Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        )}
      </div>

      <Our_Catalogue />
    </div>
  );
};

export default ChannelData;