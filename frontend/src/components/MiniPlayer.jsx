import { FaHeart, FaPause, FaStepForward } from "react-icons/fa";

const MiniPlayer = ({ songTitle, artist, coverUrl }) => {
  return (
    <div className="fixed bottom-14 left-0 right-0 bg-gray-900 px-4 py-2 flex items-center justify-between">
      {/* Song Thumbnail */}
      <div className="flex items-center gap-3">
        <img
          src={coverUrl}
          alt={songTitle}
          className="w-12 h-12 rounded object-cover"
        />
        <div>
          <h4 className="text-white text-sm font-semibold truncate max-w-[120px]">
            {songTitle}
          </h4>
          <p className="text-gray-400 text-xs truncate">{artist}</p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-4">
        <FaHeart className="text-red-500 cursor-pointer" />
        <FaPause className="text-white cursor-pointer" />
        <FaStepForward className="text-white cursor-pointer" />
      </div>
    </div>
  );
};

export default MiniPlayer;
