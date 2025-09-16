const AlbumCard = ({ title, artist, coverUrl }) => {
  return (
    <div className="flex-shrink-0 w-36 mr-4">
      <div className="w-full h-36 rounded-xl overflow-hidden bg-gray-800 shadow-md">
        <img
          src={coverUrl}
          alt={title}
          className="w-full h-full object-cover hover:scale-105 transition duration-300 ease-in-out"
        />
      </div>
      <h3 className="text-white text-sm font-semibold mt-2 truncate">
        {title}
      </h3>
      <p className="text-gray-400 text-xs truncate">
        {artist}
      </p>
    </div>
  );
};

export default AlbumCard;
