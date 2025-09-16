import { useEffect, useState } from "react";
import { useAdmin } from "../context/AdminContext";

const ListSong = () => {
  const { fetchSongs, deleteSong } = useAdmin();
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    const loadSongs = async () => {
      try {
        const data = await fetchSongs();
        console.log("🎵 Fetched Songs:", data);

        if (Array.isArray(data)) {
          setSongs(data);
        } else {
          console.error("❌ fetchSongs did not return an array:", data);
          setError("Unexpected response from server.");
        }
      } catch (err) {
        console.error("❌ Error fetching songs:", err);
        setError("Failed to load songs.");
      } finally {
        setLoading(false);
      }
    };

    loadSongs();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this song?");
    if (!confirmDelete) return;

    try {
      setDeletingId(id);
      await deleteSong(id);
      setSongs((prev) => prev.filter((song) => song._id !== id));
    } catch (err) {
      console.error("❌ Error deleting song:", err);
      alert("Failed to delete song.");
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) return <p className="text-center mt-4">Loading songs...</p>;
  if (error) return <p className="text-center mt-4 text-red-500">{error}</p>;
  if (songs.length === 0) return <p className="text-center mt-4">No songs found.</p>;

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-4">
      <h2 className="text-2xl font-bold mb-4">All Songs</h2>

      {songs.map((song) => (
        <div
          key={song._id}
          className="bg-gray-100 p-4 rounded shadow flex items-center gap-4 justify-between"
        >
          <div className="flex gap-4 items-center flex-1">
            {song.thumbnailUrl && (
              <img
                src={song.thumbnailUrl}
                alt={song.name}
                className="w-20 h-20 object-cover rounded"
              />
            )}
            <div className="flex-1">
              <h3 className="text-lg font-bold">{song.name || "Untitled Song"}</h3>
              <p className="text-sm text-gray-700">
                {song.description || "No description"}
              </p>
              {song.album && (
                <p className="text-xs text-gray-500 mt-1">
                  Album: {song.album.name || song.album}
                </p>
              )}
              {song.songUrl && (
                <audio controls className="mt-2 w-full">
                  <source src={song.songUrl} type="audio/mpeg" />
                  Your browser does not support the audio element.
                </audio>
              )}
            </div>
          </div>

          <button
            onClick={() => handleDelete(song._id)}
            className={`bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded font-semibold ${
              deletingId === song._id ? "opacity-50 cursor-not-allowed" : ""
            }`}
            disabled={deletingId === song._id}
          >
            {deletingId === song._id ? "Deleting..." : "Delete"}
          </button>
        </div>
      ))}
    </div>
  );
};

export default ListSong;
