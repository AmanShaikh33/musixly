import { useEffect, useState } from "react";
import { useAdmin } from "../context/AdminContext";

const SectionList = () => {
  const { fetchSections } = useAdmin();
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchSections();
        setSections(data || []);
      } catch (err) {
        console.error("Failed to fetch sections:", err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <div className="p-6 text-center">Loading...</div>;

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-8 bg-white text-black rounded shadow">
      <h2 className="text-2xl font-bold mb-4">📚 Home Sections</h2>

      {sections.length === 0 ? (
        <p>No sections created yet.</p>
      ) : (
        sections.map((section) => (
          <div key={section._id} className="border rounded p-4">
            <h3 className="text-xl font-semibold mb-2">
              {section.title} ({section.type})
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {section.items.length > 0 ? (
                section.items.map((item, index) => (
                  <div
                    key={item._id || `${section._id}-${index}`}
                    className="p-3 border rounded bg-gray-50 hover:bg-gray-100"
                  >
                    <p className="font-medium">{item.name || item.title}</p>
                    {item.thumbnail && (
                      <img
                        src={item.thumbnail}
                        alt={item.name || "Thumbnail"}
                        className="mt-2 w-full h-32 object-cover rounded"
                      />
                    )}
                  </div>
                ))
              ) : (
                <p className="col-span-full text-gray-500">No items in this section.</p>
              )}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default SectionList;
