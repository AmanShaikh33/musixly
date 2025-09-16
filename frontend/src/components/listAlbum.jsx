import { useEffect, useState } from "react";
import { useAdmin } from "../context/AdminContext";

const ListAlbum = () => {
  const { fetchAlbums, deleteAlbum } = useAdmin();
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    const loadAlbums = async () => {
      try {
        const data = await fetchAlbums();
        setAlbums(data);
      } catch (err) {
        console.error(err);
        setError("❌ Failed to fetch albums.");
      } finally {
        setLoading(false);
      }
    };

    loadAlbums();
  }, [fetchAlbums]);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this album?");
    if (!confirmDelete) return;

    try {
      setDeletingId(id);
      await deleteAlbum(id);
      setAlbums((prev) => prev.filter((album) => album._id !== id));
    } catch (err) {
      console.error("❌ Error deleting album:", err);
      alert("Failed to delete album.");
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) return <p className="text-center mt-4">Loading albums...</p>;
  if (error) return <p className="text-center mt-4 text-red-500">{error}</p>;
  if (albums.length === 0) return <p className="text-center mt-4">No albums found.</p>;

  return (
    <div className="max-w-3xl mx-auto space-y-4 p-4">
      <h2 className="text-2xl font-bold mb-4">All Albums</h2>

      {albums.map((album) => (
        <div
          key={album._id}
          className="bg-black text-white p-4 rounded shadow flex items-center gap-4 justify-between"
        >
          <div className="flex items-center gap-4">
            {album.thumbnail && (
              <img
                src={album.thumbnail}
                alt={album.name}
                className="w-24 h-24 object-cover rounded"
              />
            )}
            <div>
              <h3 className="text-lg font-bold">{album.name}</h3>
              <p>{album.description || "No description provided."}</p>
            </div>
          </div>

          <button
            onClick={() => handleDelete(album._id)}
            className={`bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded font-semibold ${
              deletingId === album._id ? "opacity-50 cursor-not-allowed" : ""
            }`}
            disabled={deletingId === album._id}
          >
            {deletingId === album._id ? "Deleting..." : "Delete"}
          </button>
        </div>
      ))}
    </div>
  );
};

export default ListAlbum;
