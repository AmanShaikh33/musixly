import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

// Create context
const AdminContext = createContext();

// Provider component
export const AdminProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  // Auto-login if token exists
  useEffect(() => {
    const fetchAdmin = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/admin/me", {
          withCredentials: true,
        });
        setAdmin(res.data.admin);
      } catch (err) {
        setAdmin(null);
      } finally {
        setLoading(false);
      }
    };
    fetchAdmin();
  }, []);

  // Login
  const login = async (email, password) => {
    const res = await axios.post(
      "http://localhost:8000/api/admin/login",
      { email, password },
      { withCredentials: true }
    );
    setAdmin(res.data.admin);
    return res.data.admin;
  };

  // Logout
  const logout = async () => {
    await axios.get("http://localhost:8000/api/admin/logout", {
      withCredentials: true,
    });
    setAdmin(null);
  };

  // Add Song
  const addSong = async (formData) => {
    const res = await axios.post("http://localhost:8000/api/admin/addsong", formData, {
      withCredentials: true,
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return res.data;
  };

  // Add Album
  const addAlbum = async (formData) => {
    const res = await axios.post("http://localhost:8000/api/admin/addalbum", formData, {
      withCredentials: true,
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return res.data;
  };

  // Fetch All Songs
  const fetchSongs = async () => {
    const res = await axios.get("http://localhost:8000/api/admin/songs", {
      withCredentials: true,
    });
    return res.data;
  };

  // Delete Song by ID
  const deleteSong = async (id) => {
    const res = await axios.delete(`http://localhost:8000/api/admin/deletesong/${id}`, {
      withCredentials: true,
    });
    return res.data;
  };

  // Fetch All Albums
  const fetchAlbums = async () => {
    const res = await axios.get("http://localhost:8000/api/admin/albums", {
      withCredentials: true,
    });
    console.log("📦 Albums from API:", res.data);
    return res.data;
  };

  // Delete Album by ID
  const deleteAlbum = async (id) => {
    const res = await axios.delete(`http://localhost:8000/api/admin/deletealbum/${id}`, {
      withCredentials: true,
    });
    return res.data;
  };

  // ✅ Create Section
  const createSection = async ({ title, type, items }) => {
    const res = await axios.post(
      "http://localhost:8000/api/admin/section",
      { title, type, items },
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return res.data;
  };

  // ✅ Add item to Section
  const addItemToSection = async (sectionId, itemId) => {
    const res = await axios.put(
      `http://localhost:8000/api/admin/section/${sectionId}/add-item`,
      { itemId },
      {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    return res.data;
  };

  // ✅ Fetch All Sections
  const fetchSections = async () => {
    const res = await axios.get("http://localhost:8000/api/admin/sections", {
      withCredentials: true,
    });
    return res.data.sections;
  };

  return (
    <AdminContext.Provider
      value={{
        admin,
        login,
        logout,
        loading,
        addSong,
        addAlbum,
        fetchSongs,
        deleteSong,
        fetchAlbums,
        deleteAlbum,
        createSection,
        addItemToSection,
        fetchSections,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};

// Custom hook
export const useAdmin = () => useContext(AdminContext);
