import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import AlbumCard from "../components/AlbumCard";
import SearchBar from "../components/SearchBar";
import MiniPlayer from "../components/MiniPlayer";
import BottomNav from "../components/BottomNav";
import { UserData } from "../context/UserContext";
import MM from "../assets/MM.png";

const Home = () => {
  const [albums, setAlbums] = useState([]);
  const [songs, setSongs] = useState([]);
  const { logoutUser } = UserData();
  const navigate = useNavigate();

  // Logout handler
  const handleLogout = async () => {
    await logoutUser();
    navigate("/login");
  };

  // Fetch public albums and songs
  useEffect(() => {
    const loadData = async () => {
      try {
        const albumRes = await axios.get("http://localhost:8000/api/public/albums");
        const songRes = await axios.get("http://localhost:8000/api/public/songs");

        console.log("🎵 Albums from API:", albumRes.data.albums);
        console.log("🎶 Songs from API:", songRes.data.songs);

        setAlbums(albumRes.data.albums || []);
        setSongs(songRes.data.songs || []);
      } catch (err) {
        console.error("Error fetching public data:", err);
      }
    };
    loadData();
  }, []);

  return (
    <div className="bg-black min-h-screen pb-28 px-4 text-white">
      {/* Header: Logo + Logout */}
      <div className="pt-4 pb-2 flex justify-between items-center">
        <img src={MM} alt="Musixly Logo" className="h-[50px]" />
        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-sm"
        >
          Logout
        </button>
      </div>

      {/* Search Bar */}
      <div className="mt-2">
        <SearchBar />
      </div>

      {/* Album Sections */}
      <Section title="Albums for You" items={albums} type="album" />
      <Section title="Last Session" items={albums} type="album" />
      <Section title="Recommended Songs" items={songs} type="song" />

      {/* Mini Player */}
      {songs.length > 0 && (
        <MiniPlayer
          songTitle={songs[0].name}
          artist={songs[0].description || "Unknown"}
          coverUrl={songs[0].thumbnailUrl || "https://via.placeholder.com/150"}
        />
      )}   

      {/* Bottom Navigation */}
      <BottomNav active="home" />
    </div>
  );
};

// Section Component
const Section = ({ title, items, type }) => (
  <div className="mt-6">
    <h2 className="text-white text-lg font-semibold mb-2">{title}</h2>
    <div className="flex overflow-x-auto gap-4 no-scrollbar">
      {items.map((item) => (
        <AlbumCard
          key={item._id}
          title={item.name || item.title}
          artist={type === "song" ? item.description : "Various Artists"}
          coverUrl={item.thumbnail || item.cover || "https://via.placeholder.com/150"}
        />
      ))}
    </div>
  </div>
);

export default Home;
