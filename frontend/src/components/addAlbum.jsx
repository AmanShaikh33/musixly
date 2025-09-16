import { useState, useEffect } from "react";
import { useAdmin } from "../context/AdminContext";

const AddAlbum = () => {
  const {
    addAlbum,
    fetchSections,
    createSection,
    addItemToSection,
  } = useAdmin();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [thumbnail, setThumbnail] = useState(null);
  const [thumbnailPreview, setThumbnailPreview] = useState(null);
  const [message, setMessage] = useState("");

  const [sections, setSections] = useState([]);
  const [selectedSection, setSelectedSection] = useState("");
  const [createNewSection, setCreateNewSection] = useState(false);
  const [newSectionTitle, setNewSectionTitle] = useState("");

  useEffect(() => {
    const loadSections = async () => {
      try {
        const sectionData = await fetchSections();
        setSections(sectionData || []);
      } catch (err) {
        console.error("Failed to load sections:", err);
      }
    };
    loadSections();
  }, []);

  const handleThumbnailChange = (e) => {
    const file = e.target.files[0];
    setThumbnail(file);
    setThumbnailPreview(URL.createObjectURL(file));
  };

  const handleSubmitAlbum = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!name || !description || !thumbnail) {
      return setMessage("❗ Please fill all fields.");
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("description", description);
    formData.append("thumbnail", thumbnail);

    try {
      const res = await addAlbum(formData);
      const newAlbumId = res.album._id;

      if (createNewSection && newSectionTitle) {
        const sectionRes = await createSection({
          title: newSectionTitle,
          type: "album",
          items: [newAlbumId],
        });
        console.log("🆕 New section created:", sectionRes.section);
      } else if (selectedSection) {
        await addItemToSection(selectedSection, newAlbumId);
      }

      setMessage("✅ Album added successfully!");
      setName("");
      setDescription("");
      setThumbnail(null);
      setThumbnailPreview(null);
      setSelectedSection("");
      setCreateNewSection(false);
      setNewSectionTitle("");
    } catch (err) {
      console.error(err);
      setMessage("❌ Failed to add album.");
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-10 bg-white text-black rounded shadow">
      <div>
        <h2 className="text-2xl font-bold mb-4">Add New Album</h2>
        {message && <p className="mb-4 font-medium text-red-600">{message}</p>}
        <form onSubmit={handleSubmitAlbum} className="space-y-4">
          <div>
            <label className="block font-semibold">Album Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-gray-100 p-2 rounded"
            />
          </div>

          <div>
            <label className="block font-semibold">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-gray-100 p-2 rounded"
            />
          </div>

          <div>
            <label className="block font-semibold">Upload Thumbnail</label>
            <input type="file" accept="image/*" onChange={handleThumbnailChange} />
            {thumbnailPreview && (
              <img
                src={thumbnailPreview}
                alt="Thumbnail Preview"
                className="mt-2 w-40 h-40 object-cover rounded"
              />
            )}
          </div>

          <div>
            <label className="block font-semibold">Add to Section (optional)</label>
            <select
              value={selectedSection}
              onChange={(e) => {
                const value = e.target.value;
                if (value === "new") {
                  setCreateNewSection(true);
                  setSelectedSection("");
                } else {
                  setCreateNewSection(false);
                  setSelectedSection(value);
                }
              }}
              className="w-full bg-gray-100 p-2 rounded"
            >
              <option value="">-- Select Section --</option>
              {sections.map((section) => (
                <option key={section._id} value={section._id}>
                  {section.title}
                </option>
              ))}
              <option value="new">➕ Create New Section</option>
            </select>
          </div>

          {createNewSection && (
            <div className="mt-2">
              <label className="block font-semibold">New Section Title</label>
              <input
                type="text"
                value={newSectionTitle}
                onChange={(e) => setNewSectionTitle(e.target.value)}
                placeholder="e.g., Trending Albums"
                className="w-full bg-gray-100 p-2 rounded"
              />
            </div>
          )}

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded"
          >
            Add Album
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddAlbum;
