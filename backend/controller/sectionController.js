import { HomeSection } from "../models/HomeSection.js";


// Create a new home section
export const createSection = async (req, res) => {
  try {
    const { title, type, items } = req.body;

    if (!title || !type || !items || !Array.isArray(items)) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // Capitalize type to match model names if needed
    const formattedType = type.charAt(0).toUpperCase() + type.slice(1);

    const section = await HomeSection.create({ title, type: formattedType, items });
    res.status(201).json({ message: "✅ Section created successfully", section });
  } catch (err) {
    console.error("❌ Error creating section:", err);
    res.status(500).json({ error: "❌ Server error", details: err.message });
  }
};

// Add a new album or song ID to an existing section
export const addItemToSection = async (req, res) => {
  try {
    const { id } = req.params;
    const { itemId } = req.body;

    if (!itemId) {
      return res.status(400).json({ error: "Missing item ID" });
    }

    const section = await HomeSection.findById(id);
    if (!section) {
      return res.status(404).json({ error: "Section not found" });
    }

    if (!section.items.includes(itemId)) {
      section.items.push(itemId);
      await section.save();
    }

    res.status(200).json({ message: "✅ Item added to section", section });
  } catch (err) {
    console.error("❌ Error adding item to section:", err);
    res.status(500).json({ error: "❌ Server error", details: err.message });
  }
};

// Get all home sections
export const getAllSections = async (req, res) => {
  try {
    const sections = await HomeSection.find({});

    try {
      await HomeSection.populate(sections, {
        path: "items",
        select: "name title thumbnail",
      });
    } catch (populateErr) {
      console.error("🔥 Populate failed:", populateErr);
    }

    res.status(200).json({ sections });
  } catch (err) {
    console.error("🔥 Error fetching sections:", err);
    res.status(500).json({ error: "❌ Server error", details: err.message });
  }
};
