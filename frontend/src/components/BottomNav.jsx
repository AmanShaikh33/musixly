import { FaHome, FaFire, FaVideo, FaPlayCircle } from "react-icons/fa";

const BottomNav = ({ active = "home" }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-black text-white flex justify-between px-6 py-2 border-t border-gray-800">
      <NavItem icon={<FaHome />} label="Home" isActive={active === "home"} />
      <NavItem icon={<FaFire />} label="Trending" isActive={active === "trending"} />
      <NavItem icon={<FaVideo />} label="Videos" isActive={active === "videos"} />
      <NavItem icon={<FaPlayCircle />} label="Shorts" isActive={active === "shorts"} />
    </div>
  );
};

const NavItem = ({ icon, label, isActive }) => (
  <div className={`flex flex-col items-center text-xs ${isActive ? "text-red-500" : "text-gray-400"}`}>
    <div className="text-lg">{icon}</div>
    <span>{label}</span>
  </div>
);

export default BottomNav;
