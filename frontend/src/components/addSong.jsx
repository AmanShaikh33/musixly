import { useState, useEffect } from "react";
import { useAdmin } from "../context/AdminContext";

const AddSong = () => {
  const { addSong, fetchAlbums } = useAdmin();

  const [songName, setSongName] = useState("");
  const [description, setDescription] = useState("");
  const [cover, setCover] = useState(null);
  const [coverPreview, setCoverPreview] = useState(null);
  const [songFile, setSongFile] = useState(null);
  const [albumId, setAlbumId] = useState("");
  const [albums, setAlbums] = useState([]);
  const [message, setMessage] = useState("");

  // Fetch albums for dropdown
useEffect(() => {
  const getAlbums = async () => {
    try {
      const res = await fetchAlbums();
      console.log("✅ Albums fetched:", res);
      if (Array.isArray(res)) {
        setAlbums(res);
      } else {
        console.error("fetchAlbums did not return an array:", res);
      }
    } catch (err) {
      console.error("❌ Failed to fetch albums:", err);
      setAlbums([]);
    }
  };
  getAlbums();
}, []);

  const handleCoverChange = (e) => {
    const file = e.target.files[0];
    setCover(file);
    setCoverPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!songName || !description || !cover || !songFile || !albumId) {
      return setMessage("❗ Please fill all fields.");
    }

 const formData = new FormData();
formData.append("name", songName);
formData.append("description", description);
formData.append("thumbnail", cover);    // ✅ must match multer
formData.append("song", songFile);      // ✅ must match multer
formData.append("album", albumId); 

    try {
      await addSong(formData);
      setMessage("✅ Song added successfully!");
      setSongName("");
      setDescription("");
      setCover(null);
      setCoverPreview(null);
      setSongFile(null);
      setAlbumId("");
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to add song.");
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white text-black rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Add New Song</h2>

      {message && (
        <p className="mb-4 text-center font-medium text-red-600">{message}</p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Song Name */}
        <div>
          <label className="block font-semibold">Song Name</label>
          <input
            type="text"
            value={songName}
            onChange={(e) => setSongName(e.target.value)}
            className="w-full bg-gray-100 p-2 rounded"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block font-semibold">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full bg-gray-100 p-2 rounded"
          />
        </div>

        {/* Upload Song File */}
        <div>
          <label className="block font-semibold">Upload Song File (mp3, wav)</label>
          <input
            type="file"
            accept="audio/*"
            onChange={(e) => setSongFile(e.target.files[0])}
            className="mt-1"
          />
        </div>

        {/* Cover Upload */}
        <div>
          <label className="block font-semibold">Upload Cover Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleCoverChange}
            className="mt-1"
          />
          {coverPreview && (
            <img
              src={coverPreview}
              alt="Cover Preview"
              className="mt-2 w-40 h-40 object-cover rounded"
            />
          )}
        </div>

        {/* Album Dropdown */}
        <div>
          <label className="block font-semibold">Select Album</label>
          <select
            value={albumId}
            onChange={(e) => setAlbumId(e.target.value)}
            className="w-full bg-gray-100 p-2 rounded text-black"
          >
            <option value="">-- Choose Album --</option>
            {albums.length > 0 ? (
              albums.map((album) => (
                <option key={album._id} value={album._id}>
                  {album.name}
                </option>
              ))
            ) : (
              <option disabled>No albums found</option>
            )}
          </select>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-2 rounded"
        >
          Add Song
        </button>
      </form>
    </div>
  );
};

export default AddSong;
